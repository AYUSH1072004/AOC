<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EventController;
use App\Http\Controllers\AnnouncementController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\RazorpayController;


/*
|--------------------------------------------------------------------------
| Events CRUD
|--------------------------------------------------------------------------
*/

Route::apiResource('events', EventController::class);

/*
|--------------------------------------------------------------------------
| Announcements CRUD
|--------------------------------------------------------------------------
*/
Route::apiResource('announcements', AnnouncementController::class);

/*
|--------------------------------------------------------------------------
| Members CRUD
|--------------------------------------------------------------------------
*/
Route::apiResource('members', MemberController::class);

/*
|--------------------------------------------------------------------------
| Register API
|--------------------------------------------------------------------------
*/

Route::apiResource('register', RegisterController::class);



Route::post('/razorpay/order', [RazorpayController::class, 'createOrder']);
Route::post('/register', [RegisterController::class, 'store']);
