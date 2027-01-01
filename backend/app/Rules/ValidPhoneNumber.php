<?php

declare(strict_types=1);

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;
use libphonenumber\PhoneNumberUtil;
use Throwable;

class ValidPhoneNumber implements ValidationRule
{
    public function __construct(
        protected string $countryCode
    ) {}

    /**
     * Run the validation rule.
     *
     * @param  Closure(string, ?string=):PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        try {
            $phoneNumberUtil = PhoneNumberUtil::getInstance();

            $phoneNumber = $phoneNumberUtil->parse($value, $this->countryCode);
            $phoneNumberCountryCode = $phoneNumberUtil->getRegionCodeForNumber($phoneNumber);

            if ($phoneNumberCountryCode !== $this->countryCode) {
                $fail(__('messages.validation.rules.phone_country_code', ['country_code' => $this->countryCode]));

                return;
            }

            if (! $phoneNumberUtil->isValidNumber($phoneNumber)) {
                $fail(__('messages.validation.rules.phone_invalid'));
            }
        } catch (Throwable) {
            $fail(__('messages.validation.rules.phone_unparseable'));
        }
    }
}
