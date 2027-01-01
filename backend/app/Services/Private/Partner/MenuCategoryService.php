<?php

declare(strict_types=1);

namespace App\Services\Private\Partner;

use App\Exceptions\Private\Partner\MenuCategoryOrderExceededException;
use App\Models\MenuCategory;
use App\Models\Restaurant;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class MenuCategoryService
{
    private const int MAX_MENU_CATEGORIES_ORDER = 8;

    public function createMenuCategory(array $data, Restaurant $restaurant): MenuCategory
    {
        // Get menu category order
        $menuCategoryOrder = $restaurant->menuCategories()->max('order');

        if ($menuCategoryOrder === self::MAX_MENU_CATEGORIES_ORDER) {
            throw new MenuCategoryOrderExceededException;
        }

        $data['order'] = $menuCategoryOrder === null ? 0 : $menuCategoryOrder + 1;

        return DB::transaction(function () use ($restaurant, $data) {
            $menuCategory = $restaurant->menuCategories()->create([
                'order' => $data['order'],
            ]);

            $locales = array_unique(array_merge(
                array_keys($data['name'] ?? []),
                array_keys($data['description'] ?? [])
            ));

            foreach ($locales as $locale) {
                $name = $data['name'][$locale] ?? null;

                if ($name === null) {
                    continue;
                }

                $menuCategory->translations()->create([
                    'locale' => $locale,
                    'name' => $name,
                    'description' => $data['description'][$locale] ?? null,
                ]);
            }

            return $menuCategory;
        });
    }

    public function updateMenuCategoriesOrder(array $menuCategories): Collection
    {
        return DB::transaction(function () use ($menuCategories): Collection {
            foreach ($menuCategories as $menuCategory) {
                $menuCategory->save();
            }

            return collect($menuCategories);
        });
    }

    public function updateMenuCategory(array $data, MenuCategory $menuCategory): MenuCategory
    {
        return DB::transaction(function () use ($data, $menuCategory): MenuCategory {
            $locales = array_unique(array_merge(
                array_keys($data['name'] ?? []),
                array_keys($data['description'] ?? [])
            ));

            foreach ($locales as $locale) {
                $name = $data['name'][$locale] ?? null;
                $description = $data['description'][$locale] ?? null;

                $translation = $menuCategory->translations()
                    ->where('locale', $locale)
                    ->first();

                if ($name === null) {
                    $translation?->delete();

                    continue;
                }

                if ($translation !== null) {
                    $translation->update([
                        'name' => $name,
                        'description' => $description,
                    ]);
                } else {
                    $menuCategory->translations()->create([
                        'locale' => $locale,
                        'name' => $name,
                        'description' => $description,
                    ]);
                }
            }

            return $menuCategory->fresh();
        });
    }

    public function deleteMenuCategory(MenuCategory $menuCategory): void
    {
        $menuCategory->delete();

        // Decrement menu categories order
        MenuCategory::query()
            ->where('restaurant_id', $menuCategory->restaurant_id)
            ->where('order', '>', $menuCategory->order)
            ->decrement('order');
    }
}
