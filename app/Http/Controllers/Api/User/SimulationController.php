<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Models\SimulationConfig;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SimulationController extends Controller
{
    // GET /api/v1/simulation/configs
    public function configs(): JsonResponse
    {
        return response()->json(SimulationConfig::active()->get());
    }

    // POST /api/v1/simulation/calculate
    public function calculate(Request $request): JsonResponse
    {
        $request->validate([
            'simulation_config_id' => 'required|exists:simulation_configs,id',
            'capital'              => 'required|numeric|min:100000',
            'period_years'         => 'required|integer|min:1|max:30',
        ]);

        $config = SimulationConfig::findOrFail($request->simulation_config_id);

        if ($request->capital < $config->min_capital) {
            return response()->json([
                'message' => "Modal minimal untuk {$config->name} adalah Rp " . number_format($config->min_capital, 0, ',', '.'),
            ], 422);
        }

        $result = $config->calculateReturn(
            (float) $request->capital,
            (int) $request->period_years
        );

        return response()->json($result);
    }
}
