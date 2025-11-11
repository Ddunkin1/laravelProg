<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\FacultyController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ReportController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

// Authentication Routes
Route::post('login', [AuthController::class, 'login']);
Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('me', [AuthController::class, 'me'])->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Student and Faculty API Routes (Protected)
Route::apiResource('students', StudentController::class);
Route::apiResource('faculties', FacultyController::class);

// Archived Students Routes
Route::get('students-archived', [StudentController::class, 'archived']);
Route::post('students/{id}/restore', [StudentController::class, 'restore']);
Route::delete('students/{id}/force-delete', [StudentController::class, 'forceDelete']);

// Archived Faculties Routes
Route::get('faculties-archived', [FacultyController::class, 'archived']);
Route::post('faculties/{id}/restore', [FacultyController::class, 'restore']);
Route::delete('faculties/{id}/force-delete', [FacultyController::class, 'forceDelete']);

// Department Routes
Route::apiResource('departments', DepartmentController::class);

// Course Routes
Route::apiResource('courses', CourseController::class);

// Report Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('reports/generate', [ReportController::class, 'generate']);
});
Route::get('courses/department/{departmentId}', [CourseController::class, 'byDepartment']);

// User Profile Routes (Protected)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('user', [UserController::class, 'getProfile']);
    Route::post('user/update-profile', [UserController::class, 'updateProfile']);
    Route::post('user/change-password', [UserController::class, 'changePassword']);
    Route::get('user/activity-log', [UserController::class, 'getActivityLog']);
    
    // Admin routes
    Route::middleware('admin')->group(function () {
        Route::get('admin/activity-logs', [UserController::class, 'getAllActivityLogs']);
    });
});
