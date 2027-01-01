<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Certificate extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'title_en',
        'issuer',
        'issuer_en',
        'description',
        'description_en',
        'issued_at',
        'credential_url',
        'thumbnail',
        'image',
        'is_published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'issued_at' => 'date',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
