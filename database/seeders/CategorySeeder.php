<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Infrastruktur Hijau',  'slug' => 'infrastruktur-hijau',  'icon' => 'leaf',     'color' => 'teal'],
            ['name' => 'Energi Terbarukan',     'slug' => 'energi-terbarukan',    'icon' => 'zap',      'color' => 'amber'],
            ['name' => 'Restorasi Ekosistem',   'slug' => 'restorasi-ekosistem',  'icon' => 'tree',     'color' => 'green'],
            ['name' => 'Manajemen Air',         'slug' => 'manajemen-air',        'icon' => 'droplet',  'color' => 'blue'],
            ['name' => 'Carbon Trading',        'slug' => 'carbon-trading',       'icon' => 'trending', 'color' => 'purple'],
            ['name' => 'ESG & Finance',         'slug' => 'esg-finance',          'icon' => 'bar',      'color' => 'coral'],
        ];

        foreach ($categories as $cat) {
            DB::table('categories')->insert(array_merge($cat, [
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }
    }
}
