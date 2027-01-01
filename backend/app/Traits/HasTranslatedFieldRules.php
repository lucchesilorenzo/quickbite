<?php

declare(strict_types=1);

namespace App\Traits;

use App\Enums\Locale;
use App\Rules\ValidTranslations;

trait HasTranslatedFieldRules
{
    /**
     * Decode JSON-encoded object fields sent inside multipart/form-data
     * requests (e.g. translated fields serialized by the API client).
     */
    protected function prepareForValidation(): void
    {
        foreach ($this->request->all() as $key => $value) {
            if (! is_string($value) || ! str_starts_with(mb_ltrim($value), '{')) {
                continue;
            }

            $decoded = json_decode($value, true);

            if (is_array($decoded)) {
                $this->merge([$key => $decoded]);
            }
        }
    }

    /**
     * Generate the validation rules for a translated text field:
     * an object keyed by locale (e.g. `{ "en": "Pizza", "it": "Pizza IT" }`).
     *
     * The default locale is required (non-nullable) when `required` is true.
     * Otherwise every locale is nullable and independent: a translation can
     * be filled only in a non-default locale. When `$requiredWithAttribute`
     * is given, each non-default locale of this field is required whenever
     * the same locale of that attribute has a value. Extra rules (e.g.
     * `unique`) can be added to the default locale only via
     * `$defaultLocaleRules`.
     *
     * @param  array<int, mixed>  $defaultLocaleRules
     * @return array<string, array<int, mixed>>
     */
    protected function translatedTextRules(
        string $attribute,
        int $maxLength,
        bool $required = false,
        array $defaultLocaleRules = [],
        ?string $requiredWithAttribute = null,
    ): array {
        $defaultLocale = Locale::default()->value;

        $rules = [
            $attribute => $required
                ? ['required', 'array', new ValidTranslations]
                : ['sometimes', 'nullable', 'array', new ValidTranslations],
        ];

        // Una regola per ogni lingua: dichiara la forma del payload
        // (e la fa vedere a Scramble per la generazione degli schemi).
        foreach (Locale::values() as $locale) {
            $rules["{$attribute}.{$locale}"] = ['nullable', 'string', "max:{$maxLength}"];
        }

        $defaultRules = $rules["{$attribute}.{$defaultLocale}"];

        if ($required) {
            $defaultRules = array_values(array_diff($defaultRules, ['nullable']));
            array_unshift($defaultRules, 'required');
        }

        if ($requiredWithAttribute !== null) {
            foreach (Locale::values() as $locale) {
                if ($locale === $defaultLocale) {
                    continue;
                }

                $rules["{$attribute}.{$locale}"][] = "required_with:{$requiredWithAttribute}.{$locale}";
            }
        }

        $rules["{$attribute}.{$defaultLocale}"] = array_merge($defaultRules, $defaultLocaleRules);

        return $rules;
    }
}
