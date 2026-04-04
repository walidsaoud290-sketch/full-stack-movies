<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{

    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //Rate limiting 
        RateLimiter::for('log in', function(Request $request){
    $key = $request->input('email') ?? $request->ip();
    return Limit::perMinute(5)->by($key)->response(function(){
        return response()->json([
            "status"=>false,
            "message_log_in"=>"Too many attempts. Try again later "
        ], 429);
        });
    });
    

        RateLimiter::for('sign up',function(){
            return Limit::perMinute(3)->response(function(){
                return response()->json([
                    "status"=>false,
                    "message_sign_up"=>"Too many attempts. Try again later"
                ]);
            });
        });

        
        RateLimiter::for("verify code",function(){
            return Limit::perMinute(3)->response(function(){
                return response()->json([
                    "status"=>false,
                    "message_verify_code"=>"Too many attempts . Try again later "
                ]);
            });
        });
        
    }
}
