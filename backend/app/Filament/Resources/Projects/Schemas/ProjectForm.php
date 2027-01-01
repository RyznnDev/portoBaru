<?php

namespace App\Filament\Resources\Projects\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class ProjectForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')
                    ->required()
                    ->maxLength(150),
                TextInput::make('title_en')
                    ->maxLength(150),
                Textarea::make('description')
                    ->columnSpanFull(),
                Textarea::make('description_en')
                    ->columnSpanFull(),
                TextInput::make('url')
                    ->url()
                    ->maxLength(255),
                TextInput::make('tags')
                    ->helperText('Pisahkan dengan koma')
                    ->maxLength(255),
                FileUpload::make('image_upload')
                    ->label('Image (upload)')
                    ->image()
                    ->disk('public')
                    ->directory('projects')
                    ->maxSize(4096)
                    ->helperText('Maks 4 MB. Saat simpan akan dikonversi ke WebP (max 1600px) + thumbnail 400px.')
                    ->dehydrated(false),
                TextInput::make('image')
                    ->label('Image path (auto)')
                    ->disabled()
                    ->dehydrated(),
                TextInput::make('thumbnail')
                    ->label('Thumbnail path (auto)')
                    ->disabled()
                    ->dehydrated(),
                Toggle::make('is_published')
                    ->default(true)
                    ->required(),
                TextInput::make('sort_order')
                    ->required()
                    ->numeric()
                    ->default(0),
            ]);
    }
}
