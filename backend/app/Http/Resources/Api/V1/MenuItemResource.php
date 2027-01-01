<?php

declare(strict_types=1);

namespace App\Http\Resources\Api\V1;

use App\Enums\Locale;
use App\Models\MenuItem;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin MenuItem
 */
class MenuItemResource extends JsonResource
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
            'menu_category_id' => $this->menu_category_id,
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
            'price' => $this->price,
            'image' => $this->image,
            'is_available' => $this->is_available,
            'order' => $this->order,
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
            'image_url' => $this->image_url,
        ];
    }
}
