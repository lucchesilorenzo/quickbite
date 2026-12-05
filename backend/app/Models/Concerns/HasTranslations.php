<?php

declare(strict_types=1);

namespace App\Models\Concerns;

use App\Enums\Locale;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Collection;

/**
 * @template TTranslation of Model
 */
trait HasTranslations
{
    /**
     * Get the translations for the model.
     *
     * @return HasMany<TTranslation, $this>
     */
    abstract public function translations(): HasMany;

    /**
     * Get the translation for the given locale, falling back to the default locale.
     */
    public function translation(?string $locale = null): ?Model
    {
        $locale ??= Locale::current()->value;

        /** @var Collection<int, Model> $translations */
        $translations = $this->relationLoaded('translations')
            ? $this->getRelation('translations')
            : $this->translations()->get();

        return $translations->firstWhere('locale', $locale)
            ?? $translations->firstWhere('locale', Locale::default()->value);
    }

    /**
     * Get a translated attribute for the given locale.
     */
    protected function translated(string $attribute, ?string $locale = null): ?string
    {
        $value = $this->translation($locale)?->getAttribute($attribute);

        return is_string($value) ? $value : null;
    }
}
