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
use Illuminate\Support\Facades\Storage;

/**
 * @property-read string|null $image_url
 * @property-read string $name
 * @property-read string|null $description
 */
#[Appends([
    'image_url',
    'name',
    'description',
])]
#[Fillable([
    'menu_category_id',
    'price',
    'image',
    'is_available',
    'order',
])]
class MenuItem extends Model
{
    use HasFactory;

    /** @use HasTranslations<MenuItemTranslation> */
    use HasTranslations;

    use HasUuids;

    /**
     * Get the translations for the menu item.
     *
     * @return HasMany<MenuItemTranslation, $this>
     */
    public function translations(): HasMany
    {
        return $this->hasMany(MenuItemTranslation::class);
    }

    /**
     * Get the menu category that owns the menu item.
     *
     * @return BelongsTo<MenuCategory, $this>
     */
    public function menuCategory(): BelongsTo
    {
        return $this->belongsTo(MenuCategory::class);
    }

    /**
     * Get all of the cart items for the menu item.
     *
     * @return HasMany<CartItem, $this>
     */
    public function cartItems(): HasMany
    {
        return $this->hasMany(CartItem::class);
    }

    /**
     * Get all of the order items for the menu item.
     *
     * @return HasMany<OrderItem, $this>
     */
    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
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

    /**
     * Get the image url for the menu item.
     */
    protected function imageUrl(): Attribute
    {
        return Attribute::make(
            get: fn (): ?string => $this->image
                ? Storage::disk('public')->url($this->image)
                : null
        );
    }

    protected function casts(): array
    {
        return [
            'price' => 'float',
            'is_available' => 'boolean',
        ];
    }
}
