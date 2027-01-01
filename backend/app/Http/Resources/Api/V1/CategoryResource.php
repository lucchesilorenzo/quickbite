<?php

declare(strict_types=1);

namespace App\Http\Resources\Api\V1;

use App\Enums\Locale;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Category
 */
class CategoryResource extends JsonResource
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
            'name' => $this->name,
            /** @var array<array-key, string|null> */
            'name_translations' => collect(Locale::cases())
                ->mapWithKeys(fn (Locale $locale) => [
                    $locale->value => $this->translations
                        ->firstWhere('locale', $locale)?->name,
                ])
                ->all(),
            'slug' => $this->slug,
            'image' => $this->image,
            'is_default' => $this->is_default,
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
            'image_url' => $this->image_url,
        ];
    }
}
