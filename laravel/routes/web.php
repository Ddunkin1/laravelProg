<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Test route
Route::get('/test', function () {
    return view('test');
});

// Debug route
Route::get('/debug', function () {
    return view('app-debug');
});

// Serve React app for all routes
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
