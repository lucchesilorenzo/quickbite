<?php

declare(strict_types=1);

namespace App\Providers;

use App\Enums\Locale;
use App\Listeners\HandleStripeOrderPayments;
use App\Models\User;
use App\Scramble\InferExtensions\ThrowableMethodReturnTypeExtension;
use App\Scramble\RuleTransformers\NumericInRule;
use BackedEnum;
use Dedoc\Scramble\OpenApiContext;
use Dedoc\Scramble\Scramble;
use Dedoc\Scramble\Support\EnumTransformer;
use Dedoc\Scramble\Support\Generator\ClassBasedReference;
use Dedoc\Scramble\Support\Generator\Combined\AllOf;
use Dedoc\Scramble\Support\Generator\Combined\AnyOf;
use Dedoc\Scramble\Support\Generator\OpenApi;
use Dedoc\Scramble\Support\Generator\Response;
use Dedoc\Scramble\Support\Generator\Schema;
use Dedoc\Scramble\Support\Generator\SecurityScheme;
use Dedoc\Scramble\Support\Generator\Types\ArrayType;
use Dedoc\Scramble\Support\Generator\Types\ObjectType;
use Dedoc\Scramble\Support\Generator\Types\StringType;
use Dedoc\Scramble\Support\Generator\Types\Type;
use Dedoc\Scramble\Support\Generator\Types\UnknownType;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\File;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Laravel\Cashier\Events\WebhookReceived;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        JsonResource::withoutWrapping();

        Scramble::registerExtension(ThrowableMethodReturnTypeExtension::class);

        Scramble::configure()
            ->withDocumentTransformers(function (OpenApi $openApi, OpenApiContext $context): void {
                $openApi->secure(
                    SecurityScheme::http('bearer')
                );

                $this->registerEnumSchemas($openApi, $context);
                $this->localizeTranslationMaps($openApi);
                $this->normalizeResponseSchemas($openApi);
            })
            ->withRuleTransformers([NumericInRule::class])
            ->withoutEagerLoadAnalysis();

        Event::listen(WebhookReceived::class, HandleStripeOrderPayments::class);

        ResetPassword::createUrlUsing(fn (User $user, string $token): string => config('app.frontend_url') . '/auth/reset-password?token=' . $token . '&email=' . $user->email);
    }

    /**
     * Register every backed enum as an OpenAPI schema, even when no endpoint references it.
     */
    private function registerEnumSchemas(OpenApi $openApi, OpenApiContext $context): void
    {
        foreach (File::allFiles(app_path('Enums')) as $file) {
            $enum = 'App\\Enums\\' . Str::replace(
                ['/', '\\', '.php'],
                ['\\', '\\', ''],
                $file->getRelativePathname(),
            );

            if (
                ! enum_exists($enum)
                || ! is_subclass_of($enum, BackedEnum::class)
                || $enum::cases() === []
                || $context->references->schemas->has($enum)
            ) {
                continue;
            }

            $schema = EnumTransformer::make($enum)->transform();

            if ($schema instanceof UnknownType) {
                continue;
            }

            $reference = $context->references->schemas->add(
                $enum,
                ClassBasedReference::create('schemas', $enum, $openApi->components),
            );

            $openApi->components->addSchema($reference->fullName, Schema::fromType($schema));
        }
    }

    /**
     * Expand every `*_translations` map into explicit per-locale properties,
     * so clients get `{ en: string|null, it: string|null }` instead of a
     * plain string map. Locales are read from the enum, so new ones are
     * picked up automatically.
     */
    private function localizeTranslationMaps(OpenApi $openApi): void
    {
        foreach ($openApi->components->schemas as $schema) {
            $this->localizeTranslationMapsInType($schema->type);
        }
    }

    private function localizeTranslationMapsInType(Type $type): void
    {
        if ($type instanceof ObjectType) {
            foreach ($type->properties as $key => $property) {
                if (! $property instanceof Type) {
                    continue;
                }

                if ($property instanceof ObjectType && $this->isTranslationMap($key, $property)) {
                    $type->properties[$key] = $this->asTranslationMap($property);

                    continue;
                }

                $this->localizeTranslationMapsInType($property);
            }

            if ($type->additionalProperties instanceof Type) {
                $this->localizeTranslationMapsInType($type->additionalProperties);
            }
        } elseif ($type instanceof AnyOf || $type instanceof AllOf) {
            foreach ($type->items as $item) {
                $this->localizeTranslationMapsInType($item);
            }
        } elseif ($type instanceof ArrayType) {
            $this->localizeTranslationMapsInType($type->items);
        }
    }

    private function isTranslationMap(string $key, ObjectType $type): bool
    {
        return str_ends_with($key, '_translations')
            && $type->properties === []
            && $type->additionalProperties instanceof Type;
    }

    private function asTranslationMap(ObjectType $type): ObjectType
    {
        $map = new ObjectType;
        $map->addProperties($type);
        $map->mergeExtensionProperties($type->extensionProperties());

        foreach (Locale::cases() as $locale) {
            $map->addProperty($locale->value, $type->additionalProperties?->clone());
        }

        $map->setRequired(array_map(
            fn (Locale $locale): string => $locale->value,
            Locale::cases(),
        ));

        return $map;
    }

    /**
     * Normalize responses that Scramble cannot infer accurately.
     */
    private function normalizeResponseSchemas(OpenApi $openApi): void
    {
        foreach ($openApi->paths as $path) {
            foreach ($path->operations as $operation) {
                foreach ($operation->responses ?? [] as $response) {
                    if (! $response instanceof Response) {
                        continue;
                    }

                    $code = (int) $response->code;

                    // Redirects never have a JSON body, even though Scramble infers one.
                    if ($code >= 300 && $code < 400) {
                        $response->content = [];
                    }

                    // The broadcasting authentication endpoint returns the channel auth payload.
                    if (mb_ltrim($path->path, '/') === 'broadcasting/auth' && $code === 200) {
                        $response->setContent(
                            'application/json',
                            Schema::fromType(
                                (new ObjectType)
                                    ->addProperty('auth', new StringType)
                                    ->setRequired(['auth'])
                            ),
                        );
                    }
                }
            }
        }
    }
}
