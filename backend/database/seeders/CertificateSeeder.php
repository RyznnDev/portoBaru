<?php

namespace Database\Seeders;

use App\Models\Certificate;
use Illuminate\Database\Seeder;

class CertificateSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'title' => 'Dasar Keamanan Jaringan',
                'title_en' => 'Network Security Fundamentals',
                'issuer' => 'Contoh Penerbit',
                'issuer_en' => 'Sample Issuer',
                'description' => 'Sertifikat dasar keamanan jaringan.',
                'description_en' => 'Network security fundamentals certificate.',
                'sort_order' => 1,
            ],
            [
                'title' => 'Pengantar Cyber Security',
                'title_en' => 'Introduction to Cyber Security',
                'issuer' => 'Contoh Penerbit',
                'issuer_en' => 'Sample Issuer',
                'description' => 'Sertifikat pengantar keamanan siber.',
                'description_en' => 'Introductory cyber security certificate.',
                'sort_order' => 2,
            ],
        ];

        foreach ($items as $item) {
            Certificate::updateOrCreate(
                ['title' => $item['title']],
                $item + ['is_published' => true]
            );
        }
    }
}
