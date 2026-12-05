<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\Locale;
use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Factories\Sequence;
use Illuminate\Support\Str;

/**
 * @extends Factory<Category>
 */
class CategoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'slug' => fake()->slug(),
            'image' => '',
            'is_default' => fake()->boolean(),
        ];
    }

    /**
     * Configure the model factory.
     */
    public function configure(): self
    {
        return $this->state(new Sequence(
            [
                'slug' => 'pizza',
                'image' => 'category-filters/default/pizza.jpg',
                'is_default' => true,
            ],
            [
                'slug' => 'hamburger',
                'image' => 'category-filters/default/hamburger.jpg',
                'is_default' => true,
            ],
            [
                'slug' => 'sushi',
                'image' => 'category-filters/default/sushi.jpg',
                'is_default' => true,
            ],
            [
                'slug' => 'chinese',
                'image' => 'category-filters/default/chinese.jpg',
                'is_default' => true,
            ],
            [
                'slug' => 'desserts',
                'image' => 'category-filters/default/desserts.jpg',
                'is_default' => true,
            ],
            [
                'slug' => 'drinks',
                'image' => 'category-filters/default/drinks.jpg',
                'is_default' => true,
            ],
            [
                'slug' => 'thai',
                'image' => 'category-filters/default/thai.jpg',
                'is_default' => true,
            ],
            [
                'slug' => 'mexican',
                'image' => 'category-filters/default/mexican.jpg',
                'is_default' => false,
            ]
        ))->afterCreating(function (Category $category): void {
            $category->translations()->create([
                'locale' => Locale::default()->value,
                'name' => Str::headline($category->slug),
            ]);
        });
    }
}
