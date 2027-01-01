<?php

namespace App\Support;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\ImageManager;

class ImageProcessor
{
    /**
     * @param  \Illuminate\Http\UploadedFile|string  $file  UploadedFile or path relative to public disk
     * @return array{image: string, thumbnail: string}
     */
    public static function process(mixed $file, string $directory): array
    {
        $manager = new ImageManager(new Driver());
        $base = Str::ulid()->lower();
        $disk = Storage::disk('public');

        $disk->makeDirectory($directory);

        $sourcePath = self::resolveSourcePath($file);

        $image = $manager->read($sourcePath);
        $image->scaleDown(width: 1600);
        $imagePath = $directory.'/'.$base.'.webp';
        $disk->put($imagePath, (string) $image->toWebp(82));

        $thumb = $manager->read($sourcePath);
        $thumb->scaleDown(width: 400);
        $thumbPath = $directory.'/'.$base.'-thumb.webp';
        $disk->put($thumbPath, (string) $thumb->toWebp(78));

        // clean temp upload if it was a stored temp path
        if (is_string($file) && $file !== '' && $disk->exists($file)) {
            $disk->delete($file);
        }

        return [
            'image' => $imagePath,
            'thumbnail' => $thumbPath,
        ];
    }

    public static function delete(?string ...$paths): void
    {
        $disk = Storage::disk('public');
        foreach ($paths as $path) {
            if (is_string($path) && $path !== '' && $disk->exists($path)) {
                $disk->delete($path);
            }
        }
    }

    private static function resolveSourcePath(mixed $file): string
    {
        if ($file instanceof \Illuminate\Http\UploadedFile) {
            return $file->getRealPath();
        }

        if (is_string($file) && $file !== '') {
            return Storage::disk('public')->path($file);
        }

        throw new \InvalidArgumentException('Invalid upload file.');
    }
}
