<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class FavoriteController extends Controller
{
    public function index(Request $request)
    {
        $perPage = min(max((int) $request->integer('per_page', 6), 1), 24);
        $category = $request->string('category')->trim()->lower()->value();

        $paginator = Favorite::query()
            ->where('is_published', true)
            ->when(
                in_array($category, [Favorite::CATEGORY_FILM, Favorite::CATEGORY_MUSIK, Favorite::CATEGORY_HOBI], true),
                fn ($q) => $q->where('category', $category)
            )
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->paginate($perPage, [
                'id', 'title', 'title_en', 'category',
                'description', 'description_en', 'thumbnail', 'url', 'sort_order',
            ]);

        $paginator->getCollection()->transform(fn (Favorite $f) => $this->serialize($f, false));

        return response()->json($paginator);
    }

    public function show(Favorite $favorite)
    {
        abort_unless($favorite->is_published, 404);

        return response()->json($this->serialize($favorite, true));
    }

    /** @return array<string, mixed> */
    private function serialize(Favorite $favorite, bool $detail): array
    {
        $data = [
            'id' => $favorite->id,
            'title' => $favorite->title,
            'title_en' => $favorite->title_en,
            'category' => $favorite->category,
            'description' => $favorite->description,
            'description_en' => $favorite->description_en,
            'thumbnail' => $this->url($favorite->thumbnail),
            'url' => $favorite->url,
            'sort_order' => $favorite->sort_order,
        ];

        if ($detail) {
            $data['image'] = $this->url($favorite->image);
            $data['created_at'] = $favorite->created_at;
            $data['updated_at'] = $favorite->updated_at;
        }

        return $data;
    }

    private function url(?string $path): ?string
    {
        if (! $path) return null;
        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) return $path;
        return url(Storage::disk('public')->url($path));
    }
}
