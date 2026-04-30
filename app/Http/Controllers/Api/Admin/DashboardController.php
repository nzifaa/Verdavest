<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Article;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'stats' => [
                'total_articles'     => Article::count(),
                'published_articles' => Article::published()->count(),
                'draft_articles'     => Article::draft()->count(),
            ],
            'recent_activity' => ActivityLog::with('admin:id,name')
                ->latest('created_at')
                ->limit(10)
                ->get(),
            'latest_articles' => Article::with('category:id,name,color,icon', 'admin:id,name')
                ->latest()
                ->limit(5)
                ->get(['id', 'title', 'status', 'created_at', 'category_id', 'admin_id']),
        ]);
    }
}
