<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('admins')->insert([
            [
                'name'       => 'Administrator',
                'email'      => 'admin@verdavest.eco',
                'password'   => Hash::make('Admin@1234'),
                'role'       => 'superadmin',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name'       => 'Admin Budi',
                'email'      => 'budi@verdavest.eco',
                'password'   => Hash::make('Admin@1234'),
                'role'       => 'admin',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
