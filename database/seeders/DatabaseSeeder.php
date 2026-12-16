<?php

namespace Database\Seeders;

use App\Models\Admin;
use App\Models\Category;
use App\Models\Equipment;
use App\Models\Portfolio;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin awal (password placeholder — wajib diganti saat login pertama)
        Admin::firstOrCreate(
            ['email' => 'admin@vezta.com'],
            [
                'name' => 'Admin Vezta',
                'password' => Hash::make('changeme123'),
                'must_change_password' => true,
            ]
        );

        // 5 Kategori
        $categories = [
            ['name' => 'Video Editing', 'slug' => 'video-editing', 'description' => 'Editing video profesional untuk konten sosial media, iklan, dan dokumenter.', 'is_rental' => false],
            ['name' => 'Pemasangan Website', 'slug' => 'pemasangan-website', 'description' => 'Pembuatan website company profile, landing page, dan e-commerce.', 'is_rental' => false],
            ['name' => 'Fotografi', 'slug' => 'fotografi', 'description' => 'Jasa fotografi produk, portrait, dan event.', 'is_rental' => false],
            ['name' => 'Perangkat Audio', 'slug' => 'perangkat-audio', 'description' => 'Sewa speaker, mic, dan system audio untuk event.', 'is_rental' => true],
            ['name' => 'Perangkat Cahaya', 'slug' => 'perangkat-cahaya', 'description' => 'Sewa lighting kit untuk syuting dan event.', 'is_rental' => true],
        ];

        foreach ($categories as $c) {
            Category::firstOrCreate(['slug' => $c['slug']], $c);
        }

        // 10 Peralatan
        $equipments = [
            ['name' => 'Speaker Aktif 12"', 'slug' => 'speaker-aktif-12', 'description' => 'Speaker aktif 12 inci, cocok untuk event kecil hingga menengah.', 'price_per_day' => 250000, 'stock_total' => 8, 'stock_available' => 6, 'is_active' => true, 'specs' => ['power' => '800W', 'frequency' => '50Hz-20kHz']],
            ['name' => 'Mic Wireless', 'slug' => 'mic-wireless', 'description' => 'Mikrofon wireless handheld, frekuensi stabil.', 'price_per_day' => 75000, 'stock_total' => 12, 'stock_available' => 10, 'is_active' => true, 'specs' => ['range' => '50m', 'battery' => '8 jam']],
            ['name' => 'Lighting Kit 3-in-1', 'slug' => 'lighting-kit-3in1', 'description' => 'Kit lighting LED RGB untuk syuting video dan foto.', 'price_per_day' => 350000, 'stock_total' => 5, 'stock_available' => 4, 'is_active' => true, 'specs' => ['color' => 'RGB', 'lens' => '10 lensa']],
            ['name' => 'Kamera DSLR', 'slug' => 'kamera-dslr', 'description' => 'Kamera DSLR full frame untuk syuting profesional.', 'price_per_day' => 500000, 'stock_total' => 4, 'stock_available' => 3, 'is_active' => true, 'specs' => ['sensor' => 'Full Frame', 'mp' => '45MP']],
            ['name' => 'Lensa Zoom 24-70mm', 'slug' => 'lensa-zoom-24-70', 'description' => 'Lensa zoom berkualitas tinggi untuk video dan foto.', 'price_per_day' => 200000, 'stock_total' => 6, 'stock_available' => 5, 'is_active' => true, 'specs' => ['aperture' => 'f/2.8', 'mount' => 'EF/RF']],
            ['name' => 'Tripod Video', 'slug' => 'tripod-video', 'description' => 'Tripod kokoh dengan head fluid, untuk syuting stabil.', 'price_per_day' => 50000, 'stock_total' => 10, 'stock_available' => 8, 'is_active' => true, 'specs' => ['load' => '15kg', 'height' => '160cm']],
            ['name' => 'Stabilizer Gimbal', 'slug' => 'stabilizer-gimbal', 'description' => 'Stabilizer 3-axis untuk video berjalan dan tracking.', 'price_per_day' => 150000, 'stock_total' => 3, 'stock_available' => 2, 'is_active' => true, 'specs' => ['axis' => '3-axis', 'load' => '3kg']],
            ['name' => 'DJI Mavic 3 Pro', 'slug' => 'dji-mavic-3-pro', 'description' => 'Drone profesional untuk syuting aerial.', 'price_per_day' => 750000, 'stock_total' => 2, 'stock_available' => 1, 'is_active' => true, 'specs' => ['camera' => 'Hasselblad', 'max_wind' => '20m/s']],
            ['name' => 'Audio Mixer 8 Channel', 'slug' => 'audio-mixer-8ch', 'description' => 'Mixer audio 8 channel untuk event dan syuting.', 'price_per_day' => 300000, 'stock_total' => 4, 'stock_available' => 3, 'is_active' => true, 'specs' => ['channels' => '8', 'type' => 'XLR']],
            ['name' => 'LED Panel 120W', 'slug' => 'led-panel-120w', 'description' => 'Panel LED 120W untuk lighting studio dan outdoor.', 'price_per_day' => 100000, 'stock_total' => 15, 'stock_available' => 12, 'is_active' => true, 'specs' => ['power' => '120W', 'cct' => '3200K-5600K']],
        ];

        foreach ($equipments as $e) {
            Equipment::firstOrCreate(['slug' => $e['slug']], $e);
        }

        // 1 Portofolio
        $cat = Category::where('slug', 'video-editing')->first();
        Portfolio::firstOrCreate(
            ['title' => 'Dokumentasi Event Vezta'],
            [
                'category_id' => $cat->id,
                'description' => 'Proyek dokumentasi event internal Vezta Studio.',
                'media_urls' => ['/images/portfolio/event-1.jpg', '/images/portfolio/event-2.jpg'],
            ]
        );
    }
}
