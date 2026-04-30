<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $articles = Article::with('category:id,name,color', 'admin:id,name')
            ->when($request->status, fn($q) => $q->where('status', $request->status))
            ->when($request->search, fn($q) => $q->where('title', 'like', "%{$request->search}%"))
            ->latest()
            ->paginate(10);

        return response()->json($articles);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title'       => 'required|string|max:255',
            'excerpt'     => 'nullable|string',
            'content'     => 'required|string',
            'category_id' => 'nullable|exists:categories,id',
            'status'      => 'in:published,draft',
            'thumbnail'   => 'nullable|image|max:5120',
        ]);

        $data['slug']     = Str::slug($data['title']) . '-' . Str::random(5);
        $data['admin_id'] = auth('admin')->id();

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('thumbnails', 'public');
        }

        if (($data['status'] ?? 'draft') === 'published') {
            $data['published_at'] = now();
        }

        $article = Article::create($data);

        ActivityLog::record('Artikel Diterbitkan', $article->title, 'selesai', $article);

        return response()->json($article->load('category', 'admin'), 201);
    }

    public function show(Article $article): JsonResponse
    {
        return response()->json($article->load('category', 'admin'));
    }

    public function update(Request $request, Article $article): JsonResponse
    {
        $data = $request->validate([
            'title'       => 'sometimes|string|max:255',
            'excerpt'     => 'nullable|string',
            'content'     => 'sometimes|string',
            'category_id' => 'nullable|exists:categories,id',
            'status'      => 'in:published,draft',
            'thumbnail'   => 'nullable|image|max:5120',
        ]);

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('thumbnails', 'public');
        }

        if (isset($data['status']) && $data['status'] === 'published' && ! $article->published_at) {
            $data['published_at'] = now();
        }

        $article->update($data);

        ActivityLog::record('Artikel Diperbarui', $article->title, 'penting', $article);

        return response()->json($article->fresh('category', 'admin'));
    }

    public function destroy(Article $article): JsonResponse
    {
        ActivityLog::record('Artikel Dihapus', $article->title, 'terhapus', $article);

        $article->delete();

        return response()->json(['message' => 'Artikel berhasil dihapus.']);
    }
}
