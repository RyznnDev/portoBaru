<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Favorite extends Model
{
    use HasFactory;

    public const CATEGORY_FILM = 'film';
    public const CATEGORY_MUSIK = 'musik';
    public const CATEGORY_HOBI = 'hobi';

    protected $fillable = [
        'title',
        'title_en',
        'category',
        'description',
        'description_en',
        'thumbnail',
        'image',
        'url',
        'is_published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
