<?php

declare(strict_types=1);

namespace App\Rules;

use Carbon\Carbon;
use Closure;
use Exception;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

class IsAdult implements ValidationRule
{
    public function __construct(
        protected int $minAge = 18
    ) {}

    /**
     * Run the validation rule.
     *
     * @param  Closure(string, ?string=):PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        try {
            $dob = Carbon::parse($value);
        } catch (Exception) {
            $fail(__('messages.validation.rules.valid_date'));

            return;
        }

        if ($dob->diffInYears(Carbon::now()) < $this->minAge) {
            $fail(__('messages.validation.rules.min_age', ['min_age' => $this->minAge]));
        }
    }
}
