<?php

namespace App\Filament\Resources\Favorites\Pages;

use App\Filament\Resources\Favorites\FavoriteResource;
use App\Support\ImageProcessor;
use Filament\Resources\Pages\CreateRecord;

class CreateFavorite extends CreateRecord
{
    protected static string $resource = FavoriteResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $upload = $data['image_upload'] ?? null;
        if (! empty($upload)) {
            $file = is_array($upload) ? reset($upload) : $upload;
            $paths = ImageProcessor::process($file, 'favorites');
            $data['image'] = $paths['image'];
            $data['thumbnail'] = $paths['thumbnail'];
        }
        unset($data['image_upload']);
        return $data;
    }
}
