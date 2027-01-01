<?php

declare(strict_types=1);

namespace App\Services\Private\Partner;

use App\Models\MenuCategory;
use App\Models\MenuItem;
use App\Services\Shared\FileService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Throwable;

class MenuItemService
{
    public function __construct(
        private readonly FileService $fileService
    ) {}

    public function createMenuItem(
        array $data,
        MenuCategory $menuCategory,
    ): MenuItem {
        $imagePath = null;

        try {
            if (isset($data['image']) && $data['image'] instanceof UploadedFile) {
                $imagePath = $data['image']->store('restaurants/menu-items', 'public');
                $data['image'] = $imagePath;
            }

            $menuItemOrder = $menuCategory->menuItems()->max('order');
            $data['order'] = $menuItemOrder === null ? 0 : $menuItemOrder + 1;

            return DB::transaction(function () use ($data, $menuCategory): MenuItem {
                $menuItem = $menuCategory->menuItems()->create([
                    'price' => $data['price'],
                    'image' => $data['image'] ?? null,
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

                    $menuItem->translations()->create([
                        'locale' => $locale,
                        'name' => $name,
                        'description' => $data['description'][$locale] ?? null,
                    ]);
                }

                return $menuItem->fresh();
            });
        } catch (Throwable $throwable) {
            if ($imagePath !== null) {
                $this->fileService->delete($imagePath, 'public');
            }

            throw $throwable;
        }
    }

    public function updateMenuItem(
        array $data,
        MenuItem $menuItem,
    ): MenuItem {
        $newImagePath = null;
        $oldImagePath = $menuItem->image;

        try {
            if (isset($data['image']) && $data['image'] instanceof UploadedFile) {
                $newImagePath = $data['image']->store('restaurants/menu-items', 'public');
                $data['image'] = $newImagePath;
            }

            $menuItem = DB::transaction(function () use ($data, $menuItem): MenuItem {
                $menuItem->update($data);

                $locales = array_unique(array_merge(
                    array_keys($data['name'] ?? []),
                    array_keys($data['description'] ?? [])
                ));

                foreach ($locales as $locale) {
                    $name = $data['name'][$locale] ?? null;
                    $description = $data['description'][$locale] ?? null;

                    $translation = $menuItem->translations()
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
                        $menuItem->translations()->create([
                            'locale' => $locale,
                            'name' => $name,
                            'description' => $description,
                        ]);
                    }
                }

                return $menuItem->fresh();
            });

            if ($newImagePath && $oldImagePath) {
                $this->fileService->delete(
                    $oldImagePath,
                    'public',
                    'menu-items/default'
                );
            }

            return $menuItem;
        } catch (Throwable $throwable) {
            if ($newImagePath) {
                $this->fileService->delete($newImagePath, 'public');
            }

            throw $throwable;
        }
    }

    public function updateMenuItemsOrder(array $menuItems): Collection
    {
        return DB::transaction(function () use ($menuItems): Collection {
            foreach ($menuItems as $menuItem) {
                $menuItem->save();
            }

            return collect($menuItems);
        });
    }

    public function deleteMenuItem(MenuItem $menuItem): void
    {
        $this->fileService->delete($menuItem->image, 'public', 'menu-items/default');

        $menuItem->delete();

        // Decrement menu items order
        MenuItem::query()
            ->where('menu_category_id', $menuItem->menu_category_id)
            ->where('order', '>', $menuItem->order)
            ->decrement('order');
    }
}
