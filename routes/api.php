<?php

use App\Http\Controllers\Api\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Api\Admin\ArticleController as AdminArticleController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\ProfileController;
use App\Http\Controllers\Api\Admin\ActivityLogController;
use App\Http\Controllers\Api\User\ArticleController as UserArticleController;
use App\Http\Controllers\Api\User\SimulationController;
use Illuminate\Support\Facades\Route;

// ============================================================
//  ADMIN ROUTES
// ============================================================
Route::prefix('admin')->group(function () {

    // Auth (public - tidak perlu token)
    Route::post('login',  [AdminAuthController::class, 'login']);
    Route::post('logout', [AdminAuthController::class, 'logout'])->middleware('auth:sanctum');

    // Protected (perlu token)
    Route::middleware('auth:sanctum')->group(function () {

        // Dashboard
        Route::get('dashboard', [DashboardController::class, 'index']);

        // Articles CRUD
        Route::apiResource('articles', AdminArticleController::class);

        // Profile
        Route::get('profile',         [ProfileController::class, 'show']);
        Route::put('profile',         [ProfileController::class, 'update']);
        Route::post('profile/avatar', [ProfileController::class, 'updateAvatar']);

        // Activity Logs
        Route::get('logs',        [ActivityLogController::class, 'index']);
        Route::get('logs/export', [ActivityLogController::class, 'export']);
    });
});

// ============================================================
//  USER / PUBLIC ROUTES
// ============================================================
Route::prefix('v1')->group(function () {

    // Artikel (public, tidak perlu login)
    Route::get('articles',              [UserArticleController::class, 'index']);
    Route::get('articles/{slug}',       [UserArticleController::class, 'show']);

    // Simulasi investasi
    Route::get('simulation/configs',    [SimulationController::class, 'configs']);
    Route::post('simulation/calculate', [SimulationController::class, 'calculate']);
});
