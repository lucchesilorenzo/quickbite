<?php

declare(strict_types=1);

namespace App\Http\Requests\Api\V1\Private\Partner\Menu\MenuItems;

use App\Enums\Locale;
use App\Traits\HasTranslatedFieldRules;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateMenuItemRequest extends FormRequest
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
        $menuItemId = $this->route('menuItem')?->id;
        $menuCategoryId = $this->route('menuItem')?->menu_category_id;
        $defaultLocale = Locale::default()->value;

        return [
            ...$this->translatedTextRules('name', maxLength: 30, required: true, requiredWithAttribute: 'description', defaultLocaleRules: [
                Rule::unique('menu_item_translations', 'name')
                    ->where(function ($query) use ($defaultLocale, $menuCategoryId, $menuItemId) {
                        $query->where('locale', $defaultLocale)
                            ->whereIn('menu_item_id', function ($query) use ($menuCategoryId) {
                                $query->select('id')
                                    ->from('menu_items')
                                    ->where('menu_category_id', $menuCategoryId);
                            });

                        if ($menuItemId !== null) {
                            $query->whereNot('menu_item_id', $menuItemId);
                        }
                    }),
            ]),
            ...$this->translatedTextRules('description', maxLength: 200),
            'price' => ['required', 'numeric', 'min:0', 'max:100'],
            'image' => [
                'sometimes',
                Rule::when(fn ($input) => request()->hasFile('image'), ['image', 'mimes:jpeg,png,jpg,webp', 'max:2048'], ['string']),
            ],
            'is_available' => ['required', 'boolean'],
        ];
    }
}
