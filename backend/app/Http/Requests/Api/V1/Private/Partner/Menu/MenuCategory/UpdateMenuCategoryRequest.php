<?php

declare(strict_types=1);

namespace App\Http\Requests\Api\V1\Private\Partner\Menu\MenuCategory;

use App\Enums\Locale;
use App\Traits\HasTranslatedFieldRules;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateMenuCategoryRequest extends FormRequest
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
        $menuCategory = $this->route('menuCategory');
        $restaurantId = $menuCategory?->restaurant_id;
        $defaultLocale = Locale::default()->value;

        return [
            ...$this->translatedTextRules('name', maxLength: 30, required: true, requiredWithAttribute: 'description', defaultLocaleRules: [
                Rule::unique('menu_category_translations', 'name')
                    ->where(function ($query) use ($restaurantId, $defaultLocale, $menuCategory) {
                        $query->where('locale', $defaultLocale)
                            ->whereIn('menu_category_id', function ($query) use ($restaurantId) {
                                $query->select('id')
                                    ->from('menu_categories')
                                    ->where('restaurant_id', $restaurantId);
                            });

                        if ($menuCategory?->id !== null) {
                            $query->whereNot('menu_category_id', $menuCategory->id);
                        }
                    }),
            ]),
            ...$this->translatedTextRules('description', maxLength: 200),
        ];
    }
}
