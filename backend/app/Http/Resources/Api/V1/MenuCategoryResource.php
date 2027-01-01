<?php

declare(strict_types=1);

namespace App\Http\Resources\Api\V1;

use App\Enums\Locale;
use App\Models\MenuCategory;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin MenuCategory
 */
class MenuCategoryResource extends JsonResource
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
            'name_translations' => $this->translations
                ->mapWithKeys(fn ($t) => [$t->locale->value => $t->name])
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
            'menu_items' => MenuItemResource::collection(
                $this->whenLoaded('menuItems')
            ),
        ];
    }
}
