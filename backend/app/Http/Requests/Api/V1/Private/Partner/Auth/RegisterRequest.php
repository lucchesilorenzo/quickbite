<?php

declare(strict_types=1);

namespace App\Http\Requests\Api\V1\Private\Partner\Auth;

use App\Enums\Locale;
use App\Rules\IsAdult;
use App\Rules\ValidPhoneNumber;
use Dedoc\Scramble\Attributes\SchemaName;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

#[SchemaName('PartnerRegisterRequest')]
class RegisterRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'business_name' => ['required', 'string', 'max:50'],
            'street_address' => ['required', 'string', 'max:50'],
            'building_number' => ['required', 'string', 'max:50'],
            'postcode' => ['required', 'string', 'max:50'],
            'city' => ['required', 'string', 'max:50'],
            'state' => ['required', 'string', 'max:50'],
            'first_name' => ['required', 'string', 'max:50'],
            'last_name' => ['required', 'string', 'max:50'],
            'email' => ['required', 'email', Rule::unique('users', 'email')],
            'phone_number' => [
                'required',
                'string',
                'max:50',
                new ValidPhoneNumber('IT'),
                Rule::unique('users', 'phone_number'),
            ],
            'date_of_birth' => ['required', Rule::date()->format('Y-m-d'), new IsAdult],
            'password' => [
                'required',
                'string',
                Password::min(8)
                    ->mixedCase()
                    ->numbers()
                    ->symbols(),
                'confirmed',
            ],
            'locale' => ['required', Rule::enum(Locale::class)],
        ];
    }
}
