<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Session;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthenticationController extends Controller
{
    public function LogIn(Request $request){
    $validated = $request->validate([
        'email' => 'required|email',
        'password' => 'required|string|min:6'
    ]);

    $user = User::where('email',$validated['email'])->first();
    if(!$user || !Hash::check($validated["password"],$user->password)){
        return response()->json([
            'status'=>false,
            'message_LogIn'=>'Account doesnt exist'
        ]);
    }

    $token = JWTAuth::fromUser($user);
    if(!$token){
        return response()->json([
            "status"=>false,
            "message"=>"Invalid creation token"
        ]);
    }
    return response()->json([
        'status' => true,
        'token' => $token,
    ]);
}

    public function Register(Request $request){
        $validated = $request->validate([
            'name'=>'required|string|min:3',
            'email'=>'required|email|unique:users,email',
            'password'=>'required|string|min:6'
        ]);
        $validated['password'] = Hash::make($validated['password']);
        $user = User::create($validated);

        $token = JWTAuth::fromUser($user);
        if(!$token){
            return response()->json([
                "status"=>false,
                "message"=>"Invalid creation token"
            ]);
        }
        return response()->json([
            'status'=>true,
            'token'=>$token
        ],200);
    } 

    public function Logout(){
        try {
            $token = JWTAuth::getToken();
            if(!$token){
                return response()->json([
                    'status'=>false,
                    'error'=>'token not provided'
                ]);
            }
            JWTAuth::invalidate($token);
            return response()->json([
                'status'=>true
            ]);
        } catch (\Tymon\JWTAuth\Exceptions\TokenInvalidException $th) {
            throw $th;
        }
    }

    public function getUsers(){
        $users = User::all();
        if(!$users){
            return response()->json([
                "status"=>false,
                "message"=>"Empty users"
            ]);
        }
        return $users;
    }
}
