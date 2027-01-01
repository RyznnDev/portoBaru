<?php

namespace App\Filament\Resources\Projects\Pages;

use App\Filament\Resources\Projects\ProjectResource;
use App\Support\ImageProcessor;
use Filament\Resources\Pages\CreateRecord;

class CreateProject extends CreateRecord
{
    protected static string $resource = ProjectResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $upload = $data['image_upload'] ?? null;
        if (! empty($upload)) {
            $file = is_array($upload) ? reset($upload) : $upload;
            $paths = ImageProcessor::process($file, 'projects');
            $data['image'] = $paths['image'];
            $data['thumbnail'] = $paths['thumbnail'];
        }

        unset($data['image_upload']);

        return $data;
    }
}
