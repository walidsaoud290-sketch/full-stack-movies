<?php

use App\Http\Controllers\API\MovieController;
use App\Http\Controllers\AuthenticationController;
use App\Http\Controllers\ForgetController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


    // For Authentication
    // Separate only routes which have methode post

    


    Route::post('/LogIn',[AuthenticationController::class,'LogIn'])->middleware("throttle:log in");
    Route::post('/register',[AuthenticationController::class,'Register'])->middleware("throttle:sign up");
    Route::post('/logout',[AuthenticationController::class,'logout']);

    // Forget 
    Route::post('/verifyEmail',[ForgetController::class,'verifyEmail']);
    Route::post('/verifyCode',[ForgetController::class,'verifyCode'])->middleware("throttle:verifiy code");
    Route::post('/verifyPassword',[ForgetController::class,'ResetPassword']);


    Route::middleware(["auth:api","optional_auth","movie_middleware"])->resource('/movie',MovieController::class);
    Route::middleware(["auth:api","is_admin"])->get("/users",[AuthenticationController::class,'getUsers']);




