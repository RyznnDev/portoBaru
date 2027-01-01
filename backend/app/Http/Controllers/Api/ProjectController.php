<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function index(Request $request)
    {
        $perPage = min(max((int) $request->integer('per_page', 6), 1), 12);

        $paginator = Project::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->paginate($perPage, [
                'id',
                'title',
                'title_en',
                'description',
                'description_en',
                'thumbnail',
                'url',
                'tags',
                'sort_order',
            ]);

        $paginator->getCollection()->transform(fn (Project $p) => $this->serialize($p, false));

        return response()->json($paginator);
    }

    public function show(Project $project)
    {
        abort_unless($project->is_published, 404);

        return response()->json($this->serialize($project, true));
    }

    /**
     * @return array<string, mixed>
     */
    private function serialize(Project $project, bool $detail): array
    {
        $data = [
            'id' => $project->id,
            'title' => $project->title,
            'title_en' => $project->title_en,
            'description' => $project->description,
            'description_en' => $project->description_en,
            'thumbnail' => $this->url($project->thumbnail),
            'url' => $project->url,
            'tags' => $project->tags,
            'sort_order' => $project->sort_order,
        ];

        if ($detail) {
            $data['image'] = $this->url($project->image);
            $data['created_at'] = $project->created_at;
            $data['updated_at'] = $project->updated_at;
        }

        return $data;
    }

    private function url(?string $path): ?string
    {
        if (! $path) {
            return null;
        }
        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }

        return url(Storage::disk('public')->url($path));
    }
}
