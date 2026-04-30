<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SimulationConfigSeeder extends Seeder
{
    public function run(): void
    {
        $configs = [
            [
                'name'             => 'Green Bonds (Obligasi Hijau)',
                'slug'             => 'green-bonds',
                'annual_return'    => 8.50,
                'min_period_years' => 1,
                'max_period_years' => 20,
                'min_capital'      => 1000000,
            ],
            [
                'name'             => 'Renewable Energy Stocks',
                'slug'             => 'energy-stocks',
                'annual_return'    => 12.00,
                'min_period_years' => 1,
                'max_period_years' => 30,
                'min_capital'      => 500000,
            ],
            [
                'name'             => 'Carbon Credit Fund',
                'slug'             => 'carbon-credit',
                'annual_return'    => 15.00,
                'min_period_years' => 2,
                'max_period_years' => 15,
                'min_capital'      => 5000000,
            ],
            [
                'name'             => 'Sustainability ETF',
                'slug'             => 'sustainability-etf',
                'annual_return'    => 10.00,
                'min_period_years' => 1,
                'max_period_years' => 30,
                'min_capital'      => 100000,
            ],
        ];

        foreach ($configs as $cfg) {
            DB::table('simulation_configs')->insert(array_merge($cfg, [
                'is_active'  => true,
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }
    }
}
