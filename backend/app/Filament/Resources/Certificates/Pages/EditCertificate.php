<?php

namespace App\Filament\Resources\Certificates\Pages;

use App\Filament\Resources\Certificates\CertificateResource;
use App\Support\ImageProcessor;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditCertificate extends EditRecord
{
    protected static string $resource = CertificateResource::class;

    protected function getHeaderActions(): array
    {
        return [DeleteAction::make()];
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        $upload = $data['image_upload'] ?? null;
        if (! empty($upload)) {
            $file = is_array($upload) ? reset($upload) : $upload;
            ImageProcessor::delete($this->record->image, $this->record->thumbnail);
            $paths = ImageProcessor::process($file, 'certificates');
            $data['image'] = $paths['image'];
            $data['thumbnail'] = $paths['thumbnail'];
        }
        unset($data['image_upload']);
        return $data;
    }
}
