<?php

namespace Database\Seeders;

use App\Models\Favorite;
use Illuminate\Database\Seeder;

class FavoriteSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['title' => 'Hacksaw Ridge', 'category' => Favorite::CATEGORY_FILM, 'sort_order' => 1],
            ['title' => 'Breaking Bad', 'category' => Favorite::CATEGORY_FILM, 'sort_order' => 2],
            ['title' => 'Interstellar', 'category' => Favorite::CATEGORY_FILM, 'sort_order' => 3],
            ['title' => '18', 'category' => Favorite::CATEGORY_MUSIK, 'sort_order' => 1],
            ['title' => 'Nina', 'category' => Favorite::CATEGORY_MUSIK, 'sort_order' => 2],
            ['title' => 'The cure', 'category' => Favorite::CATEGORY_MUSIK, 'sort_order' => 3],
        ];

        foreach ($items as $item) {
            Favorite::updateOrCreate(
                ['title' => $item['title'], 'category' => $item['category']],
                $item + ['is_published' => true]
            );
        }
    }
}
