<?php

use App\Http\Controllers\Api\CertificateController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\ProjectController;
use Illuminate\Support\Facades\Route;

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{project}', [ProjectController::class, 'show']);

Route::get('/certificates', [CertificateController::class, 'index']);
Route::get('/certificates/{certificate}', [CertificateController::class, 'show']);

Route::get('/favorites', [FavoriteController::class, 'index']);
Route::get('/favorites/{favorite}', [FavoriteController::class, 'show']);

Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:5,1');
