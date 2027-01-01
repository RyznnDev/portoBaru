<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'title' => 'Sistem Inventaris',
                'title_en' => 'Inventory System',
                'description' => 'Aplikasi pengelolaan inventaris barang.',
                'description_en' => 'An inventory management application.',
                'tags' => 'Laravel,MySQL',
                'sort_order' => 1,
            ],
            [
                'title' => 'Uji Ambang Air Hujan',
                'title_en' => 'Rainwater Threshold Test',
                'description' => 'Alat/monitoring ambang air hujan.',
                'description_en' => 'Rainwater threshold monitoring project.',
                'tags' => 'IoT,Sensor',
                'sort_order' => 2,
            ],
            [
                'title' => 'Website Hari Ibu',
                'title_en' => "Mother's Day Website",
                'description' => 'Halaman web ucapan Hari Ibu.',
                'description_en' => "A Mother's Day greeting web page.",
                'tags' => 'Web,Frontend',
                'sort_order' => 3,
            ],
        ];

        foreach ($items as $item) {
            Project::updateOrCreate(
                ['title' => $item['title']],
                $item + ['is_published' => true]
            );
        }
    }
}
