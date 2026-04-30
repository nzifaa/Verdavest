<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SimulationConfig extends Model
{
    protected $fillable = [
        'name', 'slug', 'annual_return',
        'min_period_years', 'max_period_years', 'min_capital', 'is_active',
    ];

    protected $casts = [
        'annual_return' => 'float',
        'min_capital'   => 'float',
        'is_active'     => 'boolean',
    ];

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Hitung estimasi keuntungan (compound interest)
     */
    public function calculateReturn(float $capital, int $years): array
    {
        $rate   = $this->annual_return / 100;
        $final  = $capital * pow(1 + $rate, $years);
        $profit = $final - $capital;

        return [
            'modal'            => $capital,
            'jangka_waktu'     => $years,
            'estimasi_return'  => $this->annual_return,
            'total_keuntungan' => round($profit),
            'total_akhir'      => round($final),
        ];
    }
}
