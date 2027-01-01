<?php

declare(strict_types=1);

namespace App\Http\Resources\Api\V1;

use App\Enums\Locale;
use App\Models\MenuCategory;
use App\Models\MenuItem;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Pagination\LengthAwarePaginator;

/**
 * @mixin MenuCategory
 *
 * @property LengthAwarePaginator<int, MenuItem> $menuItems
 */
class PartnerMenuCategoryResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'restaurant_id' => $this->restaurant_id,
            'name' => $this->name,
            /** @var array<array-key, string|null> */
            'name_translations' => collect(Locale::cases())
                ->mapWithKeys(fn (Locale $locale) => [
                    $locale->value => $this->translations
                        ->firstWhere('locale', $locale)?->name,
                ])
                ->all(),
            'description' => $this->description,
            /** @var array<array-key, string|null> */
            'description_translations' => collect(Locale::cases())
                ->mapWithKeys(fn (Locale $locale) => [
                    $locale->value => $this->translations
                        ->firstWhere('locale', $locale)?->description,
                ])
                ->all(),
            'order' => $this->order,
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
            'menu_items' => $this->menuItems->through(
                fn (MenuItem $menuItem) => MenuItemResource::make($menuItem),
            ),
        ];
    }
}
