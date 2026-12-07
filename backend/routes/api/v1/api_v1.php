<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    // === Public routes ===
    require __DIR__ . '/public/routes.php';
    require __DIR__ . '/public/auth.php';

    // === Private routes ===
    require __DIR__ . '/private/me.php';
    require __DIR__ . '/private/auth.php';
    require __DIR__ . '/private/customers.php';
    require __DIR__ . '/private/partners.php';
    require __DIR__ . '/private/riders.php';
});
