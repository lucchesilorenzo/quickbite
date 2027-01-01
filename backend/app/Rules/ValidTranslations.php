<?php

declare(strict_types=1);

namespace App\Rules;

use App\Enums\Locale;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Contracts\Validation\ValidatorAwareRule;
use Illuminate\Translation\PotentiallyTranslatedString;
use Illuminate\Validation\Validator;

/**
 * Validates that a field is a translations object: an array keyed by
 * supported locales (e.g. `{ "en": "Pizza", "it": "Pizza IT" }`).
 *
 * Values are validated by the per-locale rules declared in the request
 * (e.g. `name.en`, `name.it`), which also drive the generated API schema.
 */
class ValidTranslations implements ValidationRule, ValidatorAwareRule
{
    protected ?Validator $validator = null;

    /**
     * Set the current validator.
     */
    public function setValidator(Validator $validator): static
    {
        $this->validator = $validator;

        return $this;
    }

    /**
     * Run the validation rule.
     *
     * @param  Closure(string, ?string=):PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (! is_array($value)) {
            $fail(__('messages.validation.rules.translations_object'));

            return;
        }

        foreach (array_keys($value) as $locale) {
            if (! in_array($locale, Locale::values(), true)) {
                $this->addError(
                    "{$attribute}.{$locale}",
                    __('messages.validation.rules.translations_locale_unsupported'),
                    $fail
                );
            }
        }
    }

    /**
     * Add an error on a specific key (e.g. `description.fr`) when the
     * validator is available, otherwise fall back to the field itself.
     */
    private function addError(string $key, string $message, Closure $fail): void
    {
        if ($this->validator !== null) {
            $this->validator->errors()->add($key, $message);

            return;
        }

        $fail($message);
    }
}
