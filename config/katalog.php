<?php

/*
|--------------------------------------------------------------------------
| Katalog Layanan & Harga
|--------------------------------------------------------------------------
| Data yang ditampilkan di halaman /layanan/katalog.
|
| Struktur per category:
| - id, name, badge, note
| - sections: [
|     sectionLabel => [
|       [
|         'package' => string
|         'price'   => string
|         'desc'    => string (short)
|         'badges'  => [string] (opsional, contoh: "Paling Populer")
|         'bullets' => [string] (opsional, fitur detail)
|         'bestFor' => string (opsional, "Cocok untuk: ...")
|       ],
|       ...
|     ]
|   ]
| - addons: [
|     [ 'name' => ..., 'price' => ... ]
|   ]
|
| Cara menambah/mengubah: edit array di bawah, lalu jalankan
| `php artisan config:clear`.
*/

return [

    'title' => 'Katalog Layanan & Harga',
    'subtitle' => 'Harga bersahabat untuk mahasiswa dan UMKM. Mahasiswa dengan KTM dapat diskon 10%.',
    'waNumber' => '089653594426',
    'instagram' => '@veztastudio',

    'discounts' => [
        'title' => 'Diskon & Pembayaran',
        'items' => [
            'Mahasiswa dengan KTM: diskon 10%',
            'Pelanggan repeat order: diskon 5%',
            'Ajak teman (referral): kamu dan temanmu masing-masing dapat potongan Rp 5.000',
            'Proyek di atas Rp 300.000: DP 50% di awal, pelunasan setelah hasil dikirim, atau bisa dicicil 2 kali',
        ],
    ],

    'categories' => [

        'video' => [
            'id' => 'video',
            'name' => 'Video & Film',
            'sections' => [

                'Paket Editing Video' => [
                    [
                        'package' => 'Paket Starter',
                        'price' => 'Rp 60.000',
                        'badges' => [],
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'bullets' => [
                            'Video jadi rapi dan enak ditonton',
                            'Subtitle, jadi bisa ditonton tanpa suara',
                            'Suara dibersihkan supaya jernih',
                            'Beberapa klip digabung jadi satu alur',
                            'Teks ditambahkan sesuai kebutuhan',
                            'Revisi 1x',
                        ],
                        'bestFor' => 'Tugas kuliah, vlog, konten sederhana',
                    ],
                    [
                        'package' => 'Paket Plus',
                        'price' => 'Rp 100.000',
                        'badges' => ['Paling Populer'],
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'bullets' => [
                            'Video tampil lebih menarik di TikTok dan Reels',
                            'Efek flash dan glitch',
                            'Tampilan sinematik',
                            'Depth style dan masking untuk kesan profesional',
                            'Transisi mulus antar adegan',
                            'Gaya JJ Video',
                            'Revisi 3x',
                        ],
                        'bestFor' => 'Kreator konten, promosi produk',
                    ],
                    [
                        'package' => 'Paket Max',
                        'price' => 'Rp 150.000',
                        'badges' => ['Best Value · Full Service'],
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'bullets' => [
                            'Terima beres, semua dikerjakan kami',
                            'Color grading dan keyframe halus',
                            'Motion graphic, kamera, teks, dan animasi',
                            'Editing sesuai referensi dari kamu',
                            'Konten video berbasis AI',
                            'Export HD sampai 4K',
                            'Tanpa tambahan biaya durasi',
                            'Revisi sampai puas',
                            'Bonus: gratis sewa 2 mic condenser',
                        ],
                        'bestFor' => 'Proyek penting dan hasil premium',
                    ],
                ],

                'Layanan Video Lainnya' => [
                    [
                        'package' => 'Highlight Wedding / Event',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 150.000',
                        'bullets' => [
                            'Momen terbaik dirangkum jadi video 3-5 menit',
                            'Enak dikenang dan dibagikan ke keluarga',
                        ],
                    ],
                    [
                        'package' => 'Company Profile',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 250.000',
                        'bullets' => [
                            'Bisnis tampil profesional di mata calon klien',
                            'Tanpa perlu sewa production house',
                            'Durasi 2-3 menit',
                        ],
                    ],
                    [
                        'package' => 'Video AI 3D — Intro / Logo Reveal',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 40.000',
                        'bullets' => [
                            'Brand punya pembuka video yang keren',
                            'Tampilan konsisten di semua konten',
                        ],
                    ],
                    [
                        'package' => 'Video AI 3D — Produk',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 100.000',
                        'bullets' => [
                            'Produk terlihat mewah dan hidup',
                            'Tidak perlu studio foto mahal',
                        ],
                    ],
                    [
                        'package' => 'Video AI 3D — Animasi Karakter',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 150.000',
                        'bullets' => [
                            'Maskot atau karakter bisa bergerak dan bicara',
                            'Cocok untuk konten edukasi dan branding',
                        ],
                    ],
                ],

                'Paket Hemat Video' => [
                    [
                        'package' => 'Konten Hemat',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 85.000',
                        'bullets' => [
                            '5 video pendek, hemat Rp 15.000 dari harga satuan',
                            'Cocok untuk stok konten satu minggu',
                        ],
                    ],
                    [
                        'package' => 'Kreator',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 160.000',
                        'bullets' => [
                            '10 video pendek plus subtitle',
                            'Hemat dan konsisten untuk akun yang aktif posting',
                        ],
                    ],
                    [
                        'package' => 'UMKM Promo',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 190.000',
                        'bullets' => [
                            '3 video iklan plus 1 intro 3D',
                            'Promosi usaha langsung lengkap',
                        ],
                    ],
                ],

                'Paket Video Custom' => [
                    [
                        'package' => 'Video Custom',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Konfigurasi',
                        'badges' => ['Fleksibel'],
                        'bestFor' => 'Kebutuhan editing spesifik & kombinasi layanan',
                        'addonServices' => [
                            [
                                'id' => 'assembly_cut',
                                'name' => 'Penggabungan & Pemotongan Klip (Assembly Cut)',
                                'desc' => 'Penggabungan berbagai potongan klip mentah (raw footage) dan pembuangan bagian yang tidak diperlukan agar alur video rapi, padat, dan berkesinambungan.',
                                'price' => 3000,
                                'unit' => 'per menit',
                                'type' => 'per_min',
                            ],
                            [
                                'id' => 'subtitle',
                                'name' => 'Subtitle & Caption',
                                'desc' => 'Penambahan teks dialog atau narasi yang disinkronkan secara akurat dengan audio untuk meningkatkan keterbacaan dan retensi penonton.',
                                'price' => 4000,
                                'unit' => 'per menit',
                                'type' => 'per_min',
                            ],
                            [
                                'id' => 'hard_reference',
                                'name' => 'Kesesuaian Referensi Kompleks (Hard Reference)',
                                'desc' => 'Penyesuaian gaya editing tingkat lanjut agar semirip mungkin dengan video referensi yang Anda berikan, baik dari segi ritme, struktur, maupun detail visualnya.',
                                'price' => 10000,
                                'unit' => 'per menit',
                                'type' => 'per_min',
                            ],
                            [
                                'id' => 'voice_over',
                                'name' => 'Voice Over (Pengisi Suara)',
                                'desc' => 'Perekaman dan penyelarasan sulih suara untuk narasi video agar terdengar jelas, profesional, dan selaras dengan adegan.',
                                'price' => 20000,
                                'unit' => 'flat',
                                'type' => 'fixed',
                            ],
                            [
                                'id' => 'vfx',
                                'name' => 'Efek & Transisi (Transitions & VFX)',
                                'desc' => 'Penerapan transisi halus serta efek visual pendukung antar adegan agar perpindahan klip terasa dinamis dan tidak monoton.',
                                'note' => 'Efek transisi akan diselaraskan mengikuti ketukan atau irama audio.',
                                'price' => 20000,
                                'priceHigh' => 40000,
                                'priceThreshold' => 5,
                                'unit' => 'dinamis (≤ 5 mnt: Rp 20.000 · > 5 mnt: Rp 40.000)',
                                'type' => 'dynamic',
                            ],
                            [
                                'id' => 'motion_camera',
                                'name' => 'Pergerakan Kamera Dinamis (Motion Camera & Keyframe)',
                                'desc' => 'Penambahan animasi pergerakan kamera buatan (seperti zoom-in/out, panning, atau tracking) beserta penyesuaian keyframe agar pergerakan visual terlihat lebih hidup dan mulus.',
                                'price' => 35000,
                                'unit' => 'flat',
                                'type' => 'fixed',
                            ],
                            [
                                'id' => 'color_grading',
                                'name' => 'Color Grading',
                                'desc' => 'Penyesuaian pencahayaan, kontras, dan pewarnaan sinematik agar keseluruhan video memiliki tone yang konsisten dan sesuai dengan mood yang diinginkan.',
                                'price' => 45000,
                                'unit' => 'flat',
                                'type' => 'fixed',
                            ],
                            [
                                'id' => 'revisi',
                                'name' => 'Jaminan Revisi',
                                'desc' => 'Tambahan kuota perbaikan di luar ketentuan standar untuk memastikan hasil akhir video benar-benar sesuai dengan ekspektasi Anda.',
                                'price' => 10000,
                                'unit' => 'per revisi',
                                'type' => 'per_revisi',
                            ],
                        ],
                        'addonDesc' => 'Sesuaikan kebutuhan editing video Anda secara fleksibel—mulai dari durasi, gaya visual, hingga jumlah revisi.',
                    ],
                ],

            ],
            'note' => 'Harga Starter dan Plus bisa berubah sesuai durasi, deadline, dan request custom. Paket Max tidak terpengaruh.',
        ],

        'website' => [
            'id' => 'website',
            'name' => 'Website & Aplikasi',
            'sections' => [

                'Layanan Satuan' => [
                    [
                        'package' => 'Landing Page',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 200.000',
                        'bullets' => [
                            'Satu halaman yang fokus menjual',
                            'Bisa langsung dibagikan lewat link bio atau iklan',
                        ],
                    ],
                    [
                        'package' => 'Website Portofolio',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 300.000',
                        'bullets' => [
                            'Karya terkumpul dalam satu link profesional',
                            'Cocok untuk melamar kerja atau mencari klien',
                            'Hingga 5 halaman',
                        ],
                    ],
                    [
                        'package' => 'Website Company Profile',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 550.000',
                        'bullets' => [
                            'Usaha lebih dipercaya karena punya website sendiri',
                            'Informasi bisnis tampil lengkap dan rapi',
                            'Hingga 5 halaman',
                        ],
                    ],
                    [
                        'package' => 'Toko Online',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 1.200.000',
                        'bullets' => [
                            'Jualan 24 jam tanpa bergantung marketplace',
                            'Katalog, keranjang, dan pembayaran terintegrasi',
                        ],
                    ],
                    [
                        'package' => 'Sistem Informasi',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Mulai Rp 1.200.000',
                        'bullets' => [
                            'Data tertata rapi lewat login dan admin panel',
                            'Menggantikan pencatatan manual',
                        ],
                    ],
                    [
                        'package' => 'Aplikasi Android',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Mulai Rp 2.000.000',
                        'bullets' => [
                            'Ide jadi aplikasi nyata sesuai kebutuhan',
                            'Bisa dipakai untuk bisnis atau proyek',
                        ],
                    ],
                    [
                        'package' => 'Arduino Sederhana',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Mulai Rp 100.000',
                        'bullets' => [
                            'Alat langsung jalan',
                            'Kode sudah siap pakai, cocok untuk praktikum',
                            'Komponen dibeli terpisah',
                        ],
                    ],
                    [
                        'package' => 'Arduino Lengkap',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 200.000',
                        'bullets' => [
                            'Dapat kode, skema rangkaian, dan dokumentasi',
                            'Mudah dijelaskan saat presentasi atau sidang',
                        ],
                    ],
                    [
                        'package' => 'Desain UI Website / App',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 25.000 per screen',
                        'bullets' => [
                            'Tampilan dirancang di Figma sebelum dikoding',
                            'Hemat biaya revisi',
                        ],
                    ],
                    [
                        'package' => 'Aplikasi / Website Premium',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 5.000 - Rp 60.000',
                        'bullets' => [
                            'Akses fitur premium dengan harga jauh lebih hemat',
                            'Pilihan produk sesuai katalog',
                        ],
                    ],
                ],

                'Paket Hemat Website & Aplikasi' => [
                    [
                        'package' => 'UMKM Online',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 400.000',
                        'bullets' => [
                            'Landing page, logo basic, plus domain dan hosting 1 tahun',
                            'Satu paket siap online, tidak perlu urus satu per satu',
                        ],
                    ],
                    [
                        'package' => 'Arduino Tugas Kuliah',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 275.000',
                        'bullets' => [
                            'Rakit alat, kode, skema, dan laporan singkat',
                            'Tinggal presentasi',
                        ],
                    ],
                    [
                        'package' => 'Tugas Akhir IT',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 1.600.000',
                        'bullets' => [
                            'Sistem jadi lengkap dengan dokumentasi',
                            'Termasuk sesi penjelasan kode',
                            'Siap menghadapi pertanyaan dosen penguji',
                        ],
                    ],
                ],

                'Tambahan (Add-on)' => [
                    [
                        'package' => 'Domain & Hosting 1 Tahun',
                        'examples' => [],
                        'price' => 'Rp 200.000',
                    ],
                    [
                        'package' => 'Maintenance',
                        'examples' => [],
                        'price' => 'Rp 35.000 per bulan',
                    ],
                ],

            ],
            'note' => '',
        ],

        'desain' => [
            'id' => 'desain',
            'name' => 'Desain & Foto',
            'sections' => [

                'Layanan Satuan' => [
                    [
                        'package' => 'Logo Basic',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 40.000',
                        'bullets' => [
                            '2 pilihan konsep, 1 kali revisi',
                            'File PNG, cukup untuk memulai usaha',
                        ],
                    ],
                    [
                        'package' => 'Logo Standard',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 90.000',
                        'bullets' => [
                            '3 pilihan konsep, 3 kali revisi',
                            'File SVG, AI, dan PDF, bisa dicetak ke ukuran apa pun tanpa pecah',
                        ],
                    ],
                    [
                        'package' => 'Logo Premium',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 250.000',
                        'bullets' => [
                            'Semua isi Logo Standard',
                            'Plus panduan brand (warna, font, aturan pemakaian)',
                            'Tampilan usaha jadi konsisten',
                        ],
                    ],
                    [
                        'package' => 'Poster / Flyer',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 20.000',
                        'bullets' => [
                            'Promosi acara atau produk tampil menarik',
                            'Siap cetak atau posting',
                        ],
                    ],
                    [
                        'package' => 'Desain Menu',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 50.000',
                        'bullets' => [
                            'Menu rapi dan menggugah selera',
                            'Pelanggan lebih cepat memilih',
                            '1-2 halaman',
                        ],
                    ],
                    [
                        'package' => 'Thumbnail',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 10.000',
                        'bullets' => [
                            'Video lebih menarik untuk diklik',
                            'Potensi views naik',
                        ],
                    ],
                    [
                        'package' => 'Color Grading',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 2.500 / Rp 2.000 / Rp 1.500 per foto',
                        'bullets' => [
                            '1-10 foto: Rp 2.500 per foto',
                            '11-50 foto: Rp 2.000 per foto',
                            'Di atas 50 foto: Rp 1.500 per foto',
                            'Foto terlihat konsisten dan estetik tanpa belajar editing',
                        ],
                    ],
                    [
                        'package' => 'Remove Background',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 1.000 - Rp 3.000 per foto',
                        'bullets' => [
                            'Objek sederhana: Rp 1.000 per foto',
                            'Detail (rambut, transparan): Rp 3.000 per foto',
                            'Foto produk bersih untuk marketplace, CV, atau katalog',
                        ],
                    ],
                ],

                'Paket Hemat Desain & Foto' => [
                    [
                        'package' => 'Thumbnail 5',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 40.000',
                        'bullets' => [
                            '5 thumbnail dengan gaya seragam',
                        ],
                    ],
                    [
                        'package' => 'Thumbnail 10',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 70.000',
                        'bullets' => [
                            '10 thumbnail, harga per desain makin murah',
                        ],
                    ],
                    [
                        'package' => 'Foto Produk',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 50.000',
                        'bullets' => [
                            '20 foto, remove background plus color grading',
                            'Siap upload ke marketplace',
                        ],
                    ],
                    [
                        'package' => 'Kreator YouTube',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 100.000',
                        'bullets' => [
                            'Logo basic, 5 thumbnail, dan banner channel',
                            'Channel langsung tampil profesional',
                        ],
                    ],
                    [
                        'package' => 'Brand UMKM',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 150.000',
                        'bullets' => [
                            'Logo standard, 3 poster, dan 1 menu',
                            'Usaha punya wajah yang konsisten',
                        ],
                    ],
                ],

            ],
            'note' => '',
        ],

        'sewa' => [
            'id' => 'sewa',
            'name' => 'Sewa Peralatan',
            'note' => 'Harga per hari',
            'sections' => [

                'Sewa Satuan' => [
                    [
                        'package' => 'Tripod / Stand HP & Kamera',
                        'examples' => [],
                        'price' => 'Rp 5.000',
                        'bullets' => [
                            'Hasil rekaman stabil',
                            'Tidak perlu beli alat',
                        ],
                    ],
                    [
                        'package' => 'Mic Clip-on',
                        'examples' => [],
                        'price' => 'Rp 10.000',
                        'bullets' => [
                            'Suara jernih untuk wawancara dan vlog',
                        ],
                    ],
                    [
                        'package' => 'Ring Light',
                        'examples' => [],
                        'price' => 'Rp 10.000',
                        'bullets' => [
                            'Wajah tampak cerah dan merata saat merekam',
                        ],
                    ],
                    [
                        'package' => 'Mic Kondensor + Stand',
                        'examples' => [],
                        'price' => 'Rp 15.000',
                        'bullets' => [
                            'Kualitas suara setara podcast',
                            'Cocok untuk voice over dan rekaman',
                        ],
                    ],
                    [
                        'package' => 'Softbox / Lighting Studio',
                        'examples' => [],
                        'price' => 'Rp 20.000',
                        'bullets' => [
                            'Pencahayaan profesional untuk foto produk atau video',
                        ],
                    ],
                ],

                'Paket Sewa' => [
                    [
                        'package' => 'Studio Mini',
                        'examples' => [],
                        'price' => 'Rp 25.000',
                        'bullets' => [
                            'Mic, lampu, dan tripod sekaligus',
                            'Lebih murah daripada sewa satuan',
                        ],
                    ],
                    [
                        'package' => 'Podcast / Konten',
                        'examples' => [],
                        'price' => 'Rp 50.000',
                        'bullets' => [
                            '2 mic, 2 lampu, dan tripod',
                            'Cukup untuk rekaman 2 orang dengan suara dan cahaya layak',
                        ],
                    ],
                    [
                        'package' => 'Mingguan',
                        'examples' => [],
                        'price' => 'Tarif harian × 5',
                        'bullets' => [
                            'Sewa 7 hari cukup bayar 5 hari',
                            'Pas untuk proyek panjang',
                        ],
                    ],
                ],

                'Syarat Sewa' => [
                    [
                        'package' => 'Jaminan KTP',
                        'examples' => [],
                        'price' => '—',
                    ],
                    [
                        'package' => 'Denda Terlambat',
                        'examples' => [],
                        'price' => '50% dari tarif harian per hari',
                    ],
                    [
                        'package' => 'Kerusakan / Kehilangan',
                        'examples' => [],
                        'price' => 'Diganti sesuai harga alat',
                    ],
                    [
                        'package' => 'Sewa Setengah Hari (maks. 6 jam)',
                        'examples' => [],
                        'price' => '60% dari tarif harian',
                    ],
                ],

            ],
            'note' => '',
        ],

        'dokumen' => [
            'id' => 'dokumen',
            'name' => 'Dokumen & Akademik',
            'sections' => [

                'Layanan Satuan' => [
                    [
                        'package' => 'CV ATS',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 20.000',
                        'bullets' => [
                            'CV lolos sistem seleksi otomatis perusahaan',
                            'Lebih mudah dibaca HRD',
                        ],
                    ],
                    [
                        'package' => 'CV ATS Bilingual',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 30.000',
                        'bullets' => [
                            'Versi Indonesia dan Inggris',
                            'Siap melamar ke perusahaan lokal maupun internasional',
                        ],
                    ],
                    [
                        'package' => 'Presentasi Basic',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 3.000 per slide (min. 10 slide)',
                        'bullets' => [
                            'Slide rapi dan konsisten',
                            'Siap dipakai untuk presentasi kuliah',
                        ],
                    ],
                    [
                        'package' => 'Presentasi Custom',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 6.000 per slide',
                        'bullets' => [
                            'Tampilan lebih menarik dengan infografis atau animasi',
                            'Cocok untuk audiens yang menuntut',
                        ],
                    ],
                    [
                        'package' => 'Makalah',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 6.000 per halaman',
                        'bullets' => [
                            'Bantuan penyusunan dan perapian format sesuai panduan',
                            'Waktu kamu terhemat',
                        ],
                    ],
                    [
                        'package' => 'Cek Plagiasi',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 10.000',
                        'bullets' => [
                            'Tahu tingkat kemiripan tulisan sebelum dikumpulkan',
                            'Dapat laporan hasil',
                        ],
                    ],
                ],

                'Paket Hemat Dokumen & Akademik' => [
                    [
                        'package' => 'Karier',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 50.000',
                        'bullets' => [
                            'CV ATS bilingual, cover letter, dan optimasi LinkedIn',
                            'Profil lebih meyakinkan di mata perekrut',
                        ],
                    ],
                    [
                        'package' => 'Presentasi 15 Slide',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 35.000',
                        'bullets' => [
                            '15 slide basic',
                            'Lebih hemat daripada harga per slide',
                        ],
                    ],
                    [
                        'package' => 'Makalah Lengkap',
                        'examples' => [ ['url' => '/images/katalog/placeholder.svg', 'label' => 'Contoh hasil'] ],
                        'price' => 'Rp 85.000',
                        'bullets' => [
                            'Makalah 10 halaman, PPT 10 slide, dan cek plagiasi',
                            'Siap kumpul dan siap presentasi',
                        ],
                    ],
                ],

            ],
            'note' => '',
        ],

    ],

    'faq' => [
        'Apakah bisa konsultasi dulu sebelum mulai kerja?',
        'Bagaimana sistem pembayarannya?',
        'Apakah termasuk biaya cetak / materi?',
        'Apakah ada diskon / paket promo?',
        'Bagaimana cara order layanan?',
    ],

];
