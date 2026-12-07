<?php

declare(strict_types=1);

use App\Http\Controllers\Api\V1\Private\MeController;
use Illuminate\Support\Facades\Route;

Route::prefix('me')
    ->middleware('auth:sanctum')
    ->group(function (): void {
        Route::get('/', [MeController::class, 'me']);
        Route::patch('locale', [MeController::class, 'updateLocale']);
    });
