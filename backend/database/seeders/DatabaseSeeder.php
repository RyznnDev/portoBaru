<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminEmail = (string) config('portfolio.admin_email', 'ryanekafaisal@gmail.com');
        $adminName = (string) env('ADMIN_NAME', 'Ryan Eka Faizal');
        $adminPassword = (string) env('ADMIN_PASSWORD', '');

        $user = User::query()->firstOrCreate(
            ['email' => $adminEmail],
            ['name' => $adminName, 'password' => $adminPassword !== '' ? $adminPassword : str()->random(32)]
        );

        // keep admin in sync if env is set
        if ($adminPassword !== '' && ! $user->wasRecentlyCreated) {
            $user->forceFill(['name' => $adminName, 'password' => $adminPassword])->save();
        }

        $this->call([
            ProjectSeeder::class,
            CertificateSeeder::class,
            FavoriteSeeder::class,
        ]);
    }
}
