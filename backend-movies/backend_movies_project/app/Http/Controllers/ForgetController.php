<?php

namespace App\Http\Controllers;

use App\Mail\Mail as AppMail;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;

class ForgetController extends Controller
{
    public function verifyEmail(Request $request){
    $validated = $request->validate([
        'email' => 'required|email'
    ]);

    $user = User::where('email', $validated['email'])->first();

    if (!$user) {
        return response()->json([
            'status' => false,
            'message_email' => 'User not found'
        ]);
    }

    $code = rand(100000, 999999);

    try {
        Mail::to($validated['email'])->send(new AppMail($code));
    } catch (\Exception $e) {
        return response()->json([
            'status' => false,
            'message_email' => 'Erreur envoi email'
        ], 500);
    }
    

    Cache::put('code_user_' . $validated['email'], $code, now()->addMinutes(10));

    return response()->json([
        'status' => true,
    ]);
}

    public function verifyCode(Request $request){
    $validated = $request->validate([
        'code' => 'required|numeric|digits:6',
        'email' => 'required|email' // Add email to validation
    ]);
    
    $storedCode = Cache::get('code_user_' . $validated['email']);
    
    if($storedCode && (int)$storedCode === (int)$validated['code']){
        Cache::delete('code_user_' . $validated['email']);
        return response()->json([
            'status' => true
        ]);
    }
    
    return response()->json([
        'status' => false,
        'message_code' => 'Code invalide'
    ]);
}

    public function ResetPassword(Request $request){
        $validated = $request->validate([
            'password'=>'required|string|min:6|confirmed'
        ]);

        $user = User::where('email',$request->only('email'))->first();
        if(!$user){
            return response()->json([
                "status"=>false,
                "message"=>"User not found"
            ]);
        }
        $user->password = Hash::make($request->only("password"));
        $user->save();
        return response()->json([
            'status'=>true
        ]);

    }

}
