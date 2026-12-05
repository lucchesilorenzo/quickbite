<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\Locale;
use App\Enums\RestaurantRole;
use App\Enums\UserRole;
use App\Models\Category;
use App\Models\Offer;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Restaurant>
 */
class RestaurantFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        static $logoNumber = 1;
        static $coverNumber = 1;

        return [
            'id' => Str::orderedUuid(),
            'name' => fake()->company(),
            'slug' => fn (array $attributes) => Str::slug($attributes['name'] . '-' . $attributes['id']),
            'street_address' => 'Via Santa Maria',
            'building_number' => '2',
            'postcode' => '56126',
            'city' => 'Pisa',
            'state' => 'Tuscany',
            'country' => 'Italy',
            'latitude' => fake()->randomFloat(6, 43.7050, 43.7120),
            'longitude' => fake()->randomFloat(6, 10.4000, 10.4100),
            'phone_number' => '+39 3' . fake()->numerify('##') . ' ' . fake()->numerify('###') . ' ' . fake()->numerify('####'),
            'email' => fake()->unique()->safeEmail(),
            'min_amount' => fake()->randomElement([10, 15, 20]),
            'delivery_fee' => fake()->randomElement([0, 2.99, 4.99]),
            'service_fee' => fake()->randomElement([0, 0.30, 0.50, 0.75, 1.00]),
            'min_delivery_time' => fake()->randomElement([10, 15]),
            'max_delivery_time' => fake()->randomElement([15, 20, 25, 30]),
            'logo' => 'restaurants/logos/default/logo' . $logoNumber++ . '.jpg',
            'cover' => 'restaurants/covers/default/cover' . $coverNumber++ . '.jpg',
            'is_approved' => true,
        ];
    }

    /**
     * Configure the model factory.
     */
    public function configure(): self
    {
        return $this->afterCreating(function (Restaurant $restaurant): void {
            $restaurant->translations()->create([
                'locale' => Locale::default()->value,
                'description' => fake()->sentence(),
            ]);

            $this->assignOffersToRestaurant($restaurant);
            $this->assignCategoriesToRestaurant($restaurant);
            $this->assignPartnersToRestaurant($restaurant);
            $this->assignRidersToRestaurant($restaurant);
        });
    }

    /**
     * Assign offers to restaurant.
     */
    private function assignOffersToRestaurant(Restaurant $restaurant): void
    {
        $offersCount = random_int(0, 3);

        if ($offersCount > 0) {
            $restaurant->offers()->createMany(
                Offer::factory($offersCount)->make()->toArray()
            );
        }
    }

    /**
     * Assign categories to restaurant.
     */
    private function assignCategoriesToRestaurant(Restaurant $restaurant): void
    {
        $categories = Category::query()
            ->inRandomOrder()
            ->take(random_int(1, 3))
            ->pluck('id');

        $restaurant->categories()->attach($categories);
    }

    /**
     * Assign partners to restaurant.
     */
    private function assignPartnersToRestaurant(Restaurant $restaurant): void
    {
        // Get partners
        $partners = User::query()
            ->role(UserRole::PARTNER)
            ->inRandomOrder()
            ->pluck('id');

        // Check if the restaurant already has an owner
        $hasOwner = $restaurant->partners()
            ->wherePivot('role', RestaurantRole::OWNER)
            ->exists();

        // Check if the restaurant already has a co-owner
        $hasCoOwner = $restaurant->partners()
            ->wherePivot('role', RestaurantRole::CO_OWNER)
            ->exists();

        // Assign owner
        if (! $hasOwner && $partners->isNotEmpty()) {
            $ownerId = $partners->random();

            $restaurant->partners()->attach($ownerId, [
                'role' => RestaurantRole::OWNER,
            ]);

            // Remove owner from partners (to avoid duplicates)
            $partners = $partners->filter(fn ($id): bool => $id !== $ownerId);
        }

        // Assign co-owner
        if (! $hasCoOwner && $partners->isNotEmpty()) {
            $coOwnerId = $partners->random();

            $restaurant->partners()->attach($coOwnerId, [
                'role' => RestaurantRole::CO_OWNER,
            ]);
        }
    }

    /**
     * Assign riders to restaurant.
     */
    private function assignRidersToRestaurant(Restaurant $restaurant): void
    {
        // Get riders
        $riders = User::query()
            ->role(UserRole::RIDER)
            ->inRandomOrder()
            ->pluck('id');

        $restaurant->riders()->attach($riders, [
            'role' => RestaurantRole::RIDER,
            'is_active' => true,
        ]);
    }
}
