<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    // GET /api/v1/articles?category=&search=&page=
    public function index(Request $request): JsonResponse
    {
        $articles = Article::published()
            ->with('category:id,name,slug,color,icon', 'admin:id,name')
            ->when($request->category, fn($q) => $q->whereHas('category', fn($q) => $q->where('slug', $request->category)))
            ->when($request->search,   fn($q) => $q->where('title', 'like', "%{$request->search}%"))
            ->latest('published_at')
            ->paginate(9);

        return response()->json($articles);
    }

    // GET /api/v1/articles/{slug}
    public function show(string $slug): JsonResponse
    {
        $article = Article::published()
            ->with('category:id,name,slug,color', 'admin:id,name')
            ->where('slug', $slug)
            ->firstOrFail();

        $related = Article::published()
            ->where('category_id', $article->category_id)
            ->where('id', '!=', $article->id)
            ->limit(3)
            ->get(['id', 'title', 'slug', 'thumbnail', 'excerpt', 'published_at', 'category_id']);

        return response()->json([
            'article' => $article,
            'related' => $related,
        ]);
    }
}
