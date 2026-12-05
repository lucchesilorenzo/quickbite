<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\RestaurantRole;
use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Attributes\Appends;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

/**
 * @property-read string $full_address
 * @property-read bool $is_open
 * @property-read string|null $logo_url
 * @property-read string|null $cover_url
 * @property-read string|null $description
 */
#[Appends([
    'full_address',
    'is_open',
    'logo_url',
    'cover_url',
    'description',
])]
#[Fillable([
    'name',
    'slug',
    'street_address',
    'building_number',
    'postcode',
    'city',
    'state',
    'country',
    'latitude',
    'longitude',
    'phone_number',
    'email',
    'min_amount',
    'delivery_fee',
    'service_fee',
    'min_delivery_time',
    'max_delivery_time',
    'logo',
    'cover',
    'is_approved',
    'force_close',
])]
class Restaurant extends Model
{
    use HasFactory;

    /** @use HasTranslations<RestaurantTranslation> */
    use HasTranslations;

    use HasUuids;

    /**
     * Get the restaurant for the rider.
     */
    public static function getActiveRestaurantForRider(User $rider): ?self
    {
        return $rider->restaurants()
            ->wherePivot('role', RestaurantRole::RIDER->value)
            ->wherePivot('is_active', true)
            ->first();
    }

    /**
     * Get the translations for the restaurant.
     *
     * @return HasMany<RestaurantTranslation, $this>
     */
    public function translations(): HasMany
    {
        return $this->hasMany(RestaurantTranslation::class);
    }

    /**
     * Check if the restaurant is open.
     */
    public function calculateIsOpen(): bool
    {
        $dayName = mb_strtolower(now()->format('l'));
        $currentTime = now()->format('H:i');

        return $this->deliveryDays()
            ->where('day', $dayName)
            ->whereNotNull('start_time')
            ->whereNotNull('end_time')
            ->where('start_time', '<=', $currentTime)
            ->where('end_time', '>=', $currentTime)
            ->exists();
    }

    /**
     * Get the restaurant's partners (owner and co-owner).
     *
     * @return BelongsToMany<User, $this, RestaurantUser>
     */
    public function partners(): BelongsToMany
    {
        return $this->belongsToMany(User::class)
            ->using(RestaurantUser::class)
            ->withPivot('role')
            ->wherePivotIn('role', [RestaurantRole::OWNER, RestaurantRole::CO_OWNER]);
    }

    /**
     * Get the restaurant's riders.
     *
     * @return BelongsToMany<User, $this, RestaurantUser>
     */
    public function riders(): BelongsToMany
    {
        return $this->belongsToMany(User::class)
            ->using(RestaurantUser::class)
            ->withPivot('role', 'is_active')
            ->wherePivot('role', RestaurantRole::RIDER);
    }

    /**
     * Get the restaurant's categories.
     *
     * @return BelongsToMany<Category, $this>
     */
    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(Category::class);
    }

    /**
     * Get the restaurant's delivery days.
     *
     * @return HasMany<DeliveryDay, $this>
     */
    public function deliveryDays(): HasMany
    {
        return $this->hasMany(DeliveryDay::class);
    }

    /**
     * Get the restaurant's offers.
     *
     * @return HasMany<Offer, $this>
     */
    public function offers(): HasMany
    {
        return $this->hasMany(Offer::class);
    }

    /**
     * Get the restaurant's menu categories.
     *
     * @return HasMany<MenuCategory, $this>
     */
    public function menuCategories(): HasMany
    {
        return $this->hasMany(MenuCategory::class);
    }

    /**
     * Get the restaurant's reviews.
     *
     * @return HasMany<Review, $this>
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Get the restaurant's carts.
     *
     * @return HasMany<Cart, $this>
     */
    public function carts(): HasMany
    {
        return $this->hasMany(Cart::class);
    }

    /**
     * Get the restaurant's orders.
     *
     * @return HasMany<Order, $this>
     */
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    /**
     * Get the restaurant's job posts.
     *
     * @return HasMany<JobPost, $this>
     */
    public function jobPosts(): HasMany
    {
        return $this->hasMany(JobPost::class);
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
     * Get the full address attribute.
     */
    protected function fullAddress(): Attribute
    {
        return Attribute::make(
            get: fn (): string => "{$this->street_address} {$this->building_number}, {$this->postcode} {$this->city}, {$this->state}"
        );
    }

    /**
     * Get the is_open attribute.
     */
    protected function isOpen(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->force_close
                ? false
                : $this->calculateIsOpen()
        );
    }

    /**
     * Get the logo URL attribute.
     */
    protected function logoUrl(): Attribute
    {
        return Attribute::make(
            get: fn (): ?string => $this->logo
                ? Storage::disk('public')->url($this->logo)
                : null
        );
    }

    /**
     * Get the cover URL attribute.
     */
    protected function coverUrl(): Attribute
    {
        return Attribute::make(
            get: fn (): ?string => $this->cover
                ? Storage::disk('public')->url($this->cover)
                : null
        );
    }

    protected function casts(): array
    {
        return [
            'latitude' => 'float',
            'longitude' => 'float',
            'min_amount' => 'float',
            'delivery_fee' => 'float',
            'service_fee' => 'float',
            'is_approved' => 'boolean',
            'force_close' => 'boolean',
            'reviews_avg_rating' => 'float',
        ];
    }
}
