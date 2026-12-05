<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\Locale;
use App\Models\MenuCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Collection;

/**
 * @extends Factory<MenuCategory>
 */
class MenuCategoryFactory extends Factory
{
    /**
     * The menu categories and their items.
     *
     * @var array<string, array{
     *     description: string,
     *     items: list<array{
     *         name: string,
     *         description: string,
     *         price: float,
     *         image: string,
     *         is_available: bool,
     *         order: int
     *     }>
     * }>
     */
    private const array MENU_CATEGORIES = [
        'Starters' => [
            'description' => 'Tasty small dishes to begin your meal.',
            'items' => [
                [
                    'name' => 'Bruschetta',
                    'description' => 'Toasted bread with tomatoes and basil',
                    'price' => 6.50,
                    'image' => 'restaurants/menu-items/default/bruschetta.jpg',
                    'is_available' => true,
                    'order' => 0,
                ],
                [
                    'name' => 'Garlic Bread',
                    'description' => 'Garlic butter spread on warm bread',
                    'price' => 5.00,
                    'image' => 'restaurants/menu-items/default/garlic-bread.jpg',
                    'is_available' => true,
                    'order' => 1,
                ],
            ],
        ],
        'Main Courses' => [
            'description' => 'Hearty and satisfying main dishes.',
            'items' => [
                [
                    'name' => 'Lasagna',
                    'description' => 'Classic Italian lasagna with beef and ricotta',
                    'price' => 13.90,
                    'image' => 'restaurants/menu-items/default/lasagna.jpg',
                    'is_available' => true,
                    'order' => 0,
                ],
                [
                    'name' => 'Grilled Chicken',
                    'description' => 'Tender grilled chicken with seasonal vegetables',
                    'price' => 15.90,
                    'image' => 'restaurants/menu-items/default/grilled-chicken.jpg',
                    'is_available' => true,
                    'order' => 1,
                ],
                [
                    'name' => 'Margherita Pizza',
                    'description' => 'Classic pizza with tomato, mozzarella and fresh basil',
                    'price' => 8.00,
                    'image' => 'restaurants/menu-items/default/pizza.jpg',
                    'is_available' => true,
                    'order' => 2,
                ],
            ],
        ],
        'Drinks' => [
            'description' => 'Refreshing beverages to pair with your food.',
            'items' => [
                [
                    'name' => 'Espresso',
                    'description' => 'Strong Italian coffee',
                    'price' => 1.50,
                    'image' => 'restaurants/menu-items/default/espresso.jpg',
                    'is_available' => true,
                    'order' => 0,
                ],
                [
                    'name' => 'Chianti Red Wine',
                    'description' => 'A glass of classic Tuscan Chianti red wine',
                    'price' => 4.50,
                    'image' => 'restaurants/menu-items/default/chianti.jpg',
                    'is_available' => true,
                    'order' => 1,
                ],
            ],
        ],
        'Sides' => [
            'description' => 'Complementary sides to enhance your dish.',
            'items' => [
                [
                    'name' => 'French Fries',
                    'description' => 'Crispy fried potatoes',
                    'price' => 4.00,
                    'image' => 'restaurants/menu-items/default/french-fries.jpg',
                    'is_available' => true,
                    'order' => 0,
                ],
                [
                    'name' => 'Coleslaw',
                    'description' => 'Creamy cabbage salad',
                    'price' => 3.50,
                    'image' => 'restaurants/menu-items/default/coleslaw.jpg',
                    'is_available' => true,
                    'order' => 1,
                ],
            ],
        ],
        'Salads' => [
            'description' => 'Fresh and crisp salads for a light option.',
            'items' => [
                [
                    'name' => 'Caesar Salad',
                    'description' => 'Romaine lettuce with Caesar dressing',
                    'price' => 7.00,
                    'image' => 'restaurants/menu-items/default/caesar-salad.jpg',
                    'is_available' => true,
                    'order' => 0,
                ],
                [
                    'name' => 'Greek Salad',
                    'description' => 'Cucumbers, tomatoes, and feta cheese',
                    'price' => 7.50,
                    'image' => 'restaurants/menu-items/default/greek-salad.jpg',
                    'is_available' => true,
                    'order' => 1,
                ],
            ],
        ],
        'Desserts' => [
            'description' => 'Sweet treats to end your meal perfectly.',
            'items' => [
                [
                    'name' => 'Tiramisu',
                    'description' => 'Coffee-flavored Italian dessert',
                    'price' => 6.00,
                    'image' => 'restaurants/menu-items/default/tiramisu.jpg',
                    'is_available' => true,
                    'order' => 0,
                ],
                [
                    'name' => 'Panna Cotta',
                    'description' => 'Creamy Italian custard topped with berries',
                    'price' => 5.50,
                    'image' => 'restaurants/menu-items/default/panna-cotta.jpg',
                    'is_available' => true,
                    'order' => 1,
                ],
            ],
        ],
    ];

    private static int $order = 0;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $order = self::$order % count(self::MENU_CATEGORIES);

        self::$order++;

        return [
            'order' => $order,
        ];
    }

    /**
     * Configure the model factory.
     */
    public function configure(): self
    {
        return $this->afterCreating(function (MenuCategory $menuCategory): void {
            $categoryName = array_keys(self::MENU_CATEGORIES)[$menuCategory->order % count(self::MENU_CATEGORIES)];
            $category = self::MENU_CATEGORIES[$categoryName];

            $menuCategory->translations()->create([
                'locale' => Locale::default()->value,
                'name' => $categoryName,
                'description' => $category['description'],
            ]);

            $this->createMenuItems($menuCategory, $category['items']);
        });
    }

    /**
     * Create the menu items for the menu category.
     *
     * @param  list<array{
     *     name: string,
     *     description: string,
     *     price: float,
     *     image: string,
     *     is_available: bool,
     *     order: int
     * }>  $items
     */
    private function createMenuItems(MenuCategory $menuCategory, array $items): void
    {
        /** @var Collection<int, array<string, mixed>> $selectedItems */
        $selectedItems = collect($items)
            ->shuffle()
            ->take(random_int(1, 2))
            ->values();

        foreach ($selectedItems as $item) {
            $menuItem = $menuCategory->menuItems()->create([
                'price' => $item['price'],
                'image' => $item['image'],
                'is_available' => $item['is_available'],
                'order' => $item['order'],
            ]);

            $menuItem->translations()->create([
                'locale' => Locale::default()->value,
                'name' => $item['name'],
                'description' => $item['description'],
            ]);
        }
    }
}
