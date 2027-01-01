<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CertificateController extends Controller
{
    public function index(Request $request)
    {
        $perPage = min(max((int) $request->integer('per_page', 6), 1), 12);

        $paginator = Certificate::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->paginate($perPage, [
                'id', 'title', 'title_en', 'issuer', 'issuer_en',
                'description', 'description_en', 'issued_at',
                'credential_url', 'thumbnail', 'sort_order',
            ]);

        $paginator->getCollection()->transform(fn (Certificate $c) => $this->serialize($c, false));

        return response()->json($paginator);
    }

    public function show(Certificate $certificate)
    {
        abort_unless($certificate->is_published, 404);

        return response()->json($this->serialize($certificate, true));
    }

    /** @return array<string, mixed> */
    private function serialize(Certificate $certificate, bool $detail): array
    {
        $data = [
            'id' => $certificate->id,
            'title' => $certificate->title,
            'title_en' => $certificate->title_en,
            'issuer' => $certificate->issuer,
            'issuer_en' => $certificate->issuer_en,
            'description' => $certificate->description,
            'description_en' => $certificate->description_en,
            'issued_at' => $certificate->issued_at,
            'credential_url' => $certificate->credential_url,
            'thumbnail' => $this->url($certificate->thumbnail),
            'sort_order' => $certificate->sort_order,
        ];

        if ($detail) {
            $data['image'] = $this->url($certificate->image);
            $data['created_at'] = $certificate->created_at;
            $data['updated_at'] = $certificate->updated_at;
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
