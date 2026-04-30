<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ActivityLogController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $logs = ActivityLog::with('admin:id,name')
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->when($request->search, fn($q) => $q->where('description', 'like', "%{$request->search}%"))
            ->latest('created_at')
            ->paginate(10);

        return response()->json($logs);
    }

    public function export(): JsonResponse
    {
        $logs = ActivityLog::with('admin:id,name')->latest('created_at')->get();

        return response()->json($logs);
    }
}
