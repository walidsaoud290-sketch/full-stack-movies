<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Tymon\JWTAuth\Facades\JWTAuth;

class OptionalAuth
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        try {
            if($token = JWTAuth::getToken()){
                // it returns the user from the token if the token is valid, or not
                JWTAuth::parseToken()->authenticate();
            }
        } catch (\Throwable $th) {
            throw $th;
        }
        return $next($request);
    }
}
