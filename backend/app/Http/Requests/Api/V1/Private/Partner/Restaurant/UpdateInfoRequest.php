<?php

declare(strict_types=1);

namespace App\Http\Requests\Api\V1\Private\Partner\Restaurant;

use App\Rules\ValidPhoneNumber;
use App\Traits\HasTranslatedFieldRules;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateInfoRequest extends FormRequest
{
    use HasTranslatedFieldRules;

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
            'name' => ['required', 'string', 'min:1', 'max:50'],
            ...$this->translatedTextRules('description', maxLength: 200),
            'street_address' => ['required', 'string', 'min:1', 'max:50'],
            'building_number' => ['required', 'string', 'min:1', 'max:50'],
            'postcode' => ['required', 'string', 'min:1', 'max:50'],
            'city' => ['required', 'string', 'min:1', 'max:50'],
            'state' => ['required', 'string', 'min:1', 'max:50'],
            'email' => [
                'required',
                'email',
                Rule::unique('restaurants', 'email')->ignore($this->route('restaurant')?->id),
            ],
            'phone_number' => ['required', 'string', 'min:1', 'max:50', new ValidPhoneNumber('IT')],
            'categories' => ['required', 'array', 'min:1', 'max:3'],
            'categories.*' => ['uuid', Rule::exists('categories', 'id')],
            'logo' => [
                'sometimes',
                Rule::when(fn ($input) => request()->hasFile('logo'), ['image', 'mimes:jpeg,png,jpg,webp', 'max:2048'], ['string']),
            ],
            'cover' => [
                'sometimes',
                Rule::when(fn ($input) => request()->hasFile('cover'), ['image', 'mimes:jpeg,png,jpg,webp', 'max:2048'], ['string']),
            ],
        ];
    }
}
