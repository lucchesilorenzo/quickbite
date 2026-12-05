<?php

declare(strict_types=1);

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Attributes\Appends;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property-read string $name
 * @property-read string|null $description
 */
#[Appends([
    'name',
    'description',
])]
#[Fillable([
    'restaurant_id',
    'order',
])]
class MenuCategory extends Model
{
    use HasFactory;

    /** @use HasTranslations<MenuCategoryTranslation> */
    use HasTranslations;

    use HasUuids;

    /**
     * Get the translations for the menu category.
     *
     * @return HasMany<MenuCategoryTranslation, $this>
     */
    public function translations(): HasMany
    {
        return $this->hasMany(MenuCategoryTranslation::class);
    }

    /**
     * Get the restaurant that owns the menu category.
     *
     * @return BelongsTo<Restaurant, $this>
     */
    public function restaurant(): BelongsTo
    {
        return $this->belongsTo(Restaurant::class);
    }

    /**
     * Get the menu items for the menu category.
     *
     * @return HasMany<MenuItem, $this>
     */
    public function menuItems(): HasMany
    {
        return $this->hasMany(MenuItem::class);
    }

    /**
     * Get the translated name attribute.
     */
    protected function name(): Attribute
    {
        return Attribute::make(
            get: fn (): string => $this->translated('name') ?? '',
        );
    }

    /**
     * Get the translated description attribute.
     */
    protected function description(): Attribute
    {
        return Attribute::make(
            get: fn (): ?string => $this->translated('description'),
        );
    }
}
