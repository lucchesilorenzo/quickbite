<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\Locale;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'menu_category_id',
    'locale',
    'name',
    'description',
])]
class MenuCategoryTranslation extends Model
{
    use HasFactory;
    use HasUuids;

    /**
     * Get the menu category that owns the translation.
     *
     * @return BelongsTo<MenuCategory, $this>
     */
    public function menuCategory(): BelongsTo
    {
        return $this->belongsTo(MenuCategory::class);
    }

    protected function casts(): array
    {
        return [
            'locale' => Locale::class,
        ];
    }
}
