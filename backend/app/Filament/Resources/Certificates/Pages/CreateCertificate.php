<?php

namespace App\Filament\Resources\Certificates\Pages;

use App\Filament\Resources\Certificates\CertificateResource;
use App\Support\ImageProcessor;
use Filament\Resources\Pages\CreateRecord;

class CreateCertificate extends CreateRecord
{
    protected static string $resource = CertificateResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $upload = $data['image_upload'] ?? null;
        if (! empty($upload)) {
            $file = is_array($upload) ? reset($upload) : $upload;
            $paths = ImageProcessor::process($file, 'certificates');
            $data['image'] = $paths['image'];
            $data['thumbnail'] = $paths['thumbnail'];
        }
        unset($data['image_upload']);
        return $data;
    }
}
