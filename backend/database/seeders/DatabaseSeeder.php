<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->firstOrCreate(
            ['email' => 'admin@example.com'],
            ['name' => 'Admin', 'password' => 'change-me']
        );

        $this->call([
            ProjectSeeder::class,
            CertificateSeeder::class,
            FavoriteSeeder::class,
        ]);
    }
}
