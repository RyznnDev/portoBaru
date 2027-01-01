<?php

namespace App\Filament\Resources\Favorites\Pages;

use App\Filament\Resources\Favorites\FavoriteResource;
use App\Support\ImageProcessor;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditFavorite extends EditRecord
{
    protected static string $resource = FavoriteResource::class;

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
            $paths = ImageProcessor::process($file, 'favorites');
            $data['image'] = $paths['image'];
            $data['thumbnail'] = $paths['thumbnail'];
        }
        unset($data['image_upload']);
        return $data;
    }
}
