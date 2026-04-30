<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        $admin = Admin::where('email', $request->email)->first();

        if (! $admin || ! Hash::check($request->password, $admin->password)) {
            return response()->json(['message' => 'Email atau kata sandi salah.'], 401);
        }

        $token = $admin->createToken('admin-token')->plainTextToken;

        ActivityLog::create([
            'admin_id'    => $admin->id,
            'action'      => 'Login',
            'description' => 'Admin masuk ke sistem',
            'status'      => 'selesai',
            'ip_address'  => $request->ip(),
        ]);

        return response()->json([
            'token' => $token,
            'admin' => [
                'id'     => $admin->id,
                'name'   => $admin->name,
                'email'  => $admin->email,
                'role'   => $admin->role,
                'avatar' => $admin->avatar ? asset('storage/' . $admin->avatar) : null,
            ],
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Berhasil keluar.']);
    }
}
