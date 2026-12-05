<?php

declare(strict_types=1);

namespace App\Enums;

enum Locale: string
{
    case EN = 'en';
    case IT = 'it';

    /**
     * Get the enum values.
     */
    public static function values(): array
    {
        return collect(self::cases())
            ->pluck('value')
            ->toArray();
    }

    /**
     * Get the currently active locale.
     */
    public static function current(): self
    {
        return self::tryFrom(app()->getLocale()) ?? self::default();
    }

    /**
     * Get the default locale.
     */
    public static function default(): self
    {
        return self::tryFrom((string) config('app.fallback_locale')) ?? self::EN;
    }
}
