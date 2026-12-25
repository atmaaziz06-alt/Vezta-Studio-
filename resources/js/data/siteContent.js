/**
 * ============================================================================
 * VEZTA STUDIO — PUSAT DATA MEDIA, THUMBNAIL, PORTOFOLIO & KONTAK
 * ============================================================================
 * Semua foto thumbnail layanan, data portofolio, link file asli, dan nomor
 * WhatsApp admin dikumpulkan dalam 1 file ini supaya mudah dikustom kapan saja.
 *
 * Cara mengganti foto:
 * - Ganti nilai `url` atau `thumbnail` dengan link gambar baru (misalnya link
 *   Google Drive direct / Unsplash / atau file lokal di `/images/...`).
 * - Ganti `originalFileUrl` pada `PORTFOLIO_ITEMS` dengan link file asli
 *   (Google Drive, YouTube, website live, PDF, Figma, dll).
 * ============================================================================
 */

export const SITE_CONFIG = {
    brandName: 'Vezta Studio',
    waNumber: '089653594426',
    waInternational: '6289653594426',
    instagram: '@veztastudio',
    instagramUrl: 'https://instagram.com/veztastudio',
    tiktok: '@veztastudio',
    tiktokUrl: 'https://tiktok.com/@veztastudio',
};

/** Helper membuat link WhatsApp dengan pesan otomatis */
export function buildWaUrl(message = '') {
    const cleanNumber = SITE_CONFIG.waInternational;
    if (!message) return `https://wa.me/${cleanNumber}`;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/** Fallback gambar jika koneksi user offline / gambar gagal dimuat */
export const FALLBACK_IMAGE = '/images/katalog/placeholder.svg';

/**
 * Optimasi ukuran gambar Unsplash otomatis:
 * - Kartu thumbnail cukup w=520&q=70 (~25KB, super cepat)
 * - Modal / Lightbox zoom otomatis pakai w=1200&q=85 (tajam HD)
 */
export function optimizeImage(url, width = 520, quality = 70) {
    if (!url || !url.includes('images.unsplash.com')) return url || FALLBACK_IMAGE;
    return url
        .replace(/([?&])w=\d+/, `$1w=${width}`)
        .replace(/([?&])q=\d+/, `$1q=${quality}`);
}

/**
 * ============================================================================
 * 1. THUMBNAIL LAYANAN DI HALAMAN BERANDA (HOME)
 * ============================================================================
 */
export const HOME_SERVICE_THUMBNAILS = {
    video: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80',
    website: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    desain: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80',
    foto: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80',
    sewa: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    dokumen: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=900&q=80',
    default: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
};

export function getHomeServiceThumbnail(categoryName = '') {
    const name = categoryName.toLowerCase();
    if (name.includes('video') || name.includes('film')) return HOME_SERVICE_THUMBNAILS.video;
    if (name.includes('web') || name.includes('aplikasi') || name.includes('site')) return HOME_SERVICE_THUMBNAILS.website;
    if (name.includes('desain') || name.includes('design') || name.includes('logo') || name.includes('brand')) return HOME_SERVICE_THUMBNAILS.desain;
    if (name.includes('foto') || name.includes('photo')) return HOME_SERVICE_THUMBNAILS.foto;
    if (name.includes('sewa') || name.includes('alat') || name.includes('kamera')) return HOME_SERVICE_THUMBNAILS.sewa;
    if (name.includes('dokumen') || name.includes('akademik') || name.includes('proposal')) return HOME_SERVICE_THUMBNAILS.dokumen;
    return HOME_SERVICE_THUMBNAILS.default;
}

/**
 * ============================================================================
 * 2. THUMBNAIL KATALOG LAYANAN (PER PAKET & DEFAULT KATEGORI)
 * ============================================================================
 * Setiap paket bisa memiliki 1 atau lebih foto contoh di array `examples`.
 * Tinggal ganti `url` dan `label` sesuai kebutuhan Anda.
 */
export const KATALOG_CATEGORY_DEFAULTS = {
    video: [
        {
            url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
            label: 'Editing Video Profesional',
        },
    ],
    website: [
        {
            url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
            label: 'Pengembangan Website & App',
        },
    ],
    desain: [
        {
            url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=80',
            label: 'Desain Grafis & Branding',
        },
    ],
    sewa: [
        {
            url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
            label: 'Peralatan Produksi Studio',
        },
    ],
    dokumen: [
        {
            url: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1000&q=80',
            label: 'Dokumen & Akademik Rapi',
        },
    ],
};

export const KATALOG_PACKAGE_THUMBNAILS = {
    // --- VIDEO & FILM ---
    'Paket Starter': [
        {
            url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
            label: 'Timeline Editing Rapi',
        },
    ],
    'Paket Plus': [
        {
            url: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80',
            label: 'Editing Sinematik & Reels',
        },
    ],
    'Paket Max': [
        {
            url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80',
            label: 'Full Service 4K & Grading',
        },
    ],
    'Highlight Wedding / Event': [
        {
            url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
            label: 'Highlight Event & Wedding',
        },
    ],
    'Company Profile': [
        {
            url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
            label: 'Video Profil Perusahaan',
        },
    ],
    'Video AI 3D — Intro / Logo Reveal': [
        {
            url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
            label: '3D Intro & Logo Reveal',
        },
    ],
    'Video AI 3D — Produk': [
        {
            url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
            label: 'Visual 3D Showcase Produk',
        },
    ],
    'Video AI 3D — Animasi Karakter': [
        {
            url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1000&q=80',
            label: 'Animasi Karakter 3D',
        },
    ],
    'Konten Hemat': [
        {
            url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Konten Short-Form',
        },
    ],
    'Kreator': [
        {
            url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Kreator Aktif',
        },
    ],
    'UMKM Promo': [
        {
            url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
            label: 'Video Iklan Promosi UMKM',
        },
    ],
    'Video Custom': [
        {
            url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
            label: 'Konfigurasi Editing Custom',
        },
    ],

    // --- WEBSITE & APLIKASI ---
    'Landing Page': [
        {
            url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
            label: 'Landing Page Konversi Tinggi',
        },
    ],
    'Website Portofolio': [
        {
            url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80',
            label: 'Website Portofolio Modern',
        },
    ],
    'Website Company Profile': [
        {
            url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
            label: 'Website Company Profile',
        },
    ],
    'Toko Online': [
        {
            url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
            label: 'Toko Online & Katalog',
        },
    ],
    'Sistem Informasi': [
        {
            url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
            label: 'Dashboard & Admin Panel',
        },
    ],
    'Aplikasi Android': [
        {
            url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80',
            label: 'Aplikasi Mobile Android',
        },
    ],
    'Arduino Sederhana': [
        {
            url: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=1000&q=80',
            label: 'Prototipe Arduino & Sensor',
        },
    ],
    'Arduino Lengkap': [
        {
            url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
            label: 'Rangkaian IoT & Dokumentasi',
        },
    ],
    'Desain UI Website / App': [
        {
            url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1000&q=80',
            label: 'Desain UI/UX di Figma',
        },
    ],
    'Aplikasi / Website Premium': [
        {
            url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
            label: 'Akses Aplikasi Premium',
        },
    ],
    'UMKM Online': [
        {
            url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket UMKM Go Online',
        },
    ],
    'Arduino Tugas Kuliah': [
        {
            url: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Arduino Kuliah',
        },
    ],
    'Tugas Akhir IT': [
        {
            url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
            label: 'Sistem Tugas Akhir IT',
        },
    ],
    'Domain & Hosting 1 Tahun': [
        {
            url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
            label: 'Server Domain & Hosting',
        },
    ],
    'Maintenance': [
        {
            url: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1000&q=80',
            label: 'Perawatan Website Bulanan',
        },
    ],

    // --- DESAIN & FOTO ---
    'Logo Basic': [
        {
            url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=80',
            label: 'Desain Logo Minimalis',
        },
    ],
    'Logo Standard': [
        {
            url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80',
            label: 'Logo Vector Profesional',
        },
    ],
    'Logo Premium': [
        {
            url: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=80',
            label: 'Logo & Brand Guidelines',
        },
    ],
    'Poster / Flyer': [
        {
            url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80',
            label: 'Poster & Flyer Promosi',
        },
    ],
    'Desain Menu': [
        {
            url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
            label: 'Desain Menu Kuliner',
        },
    ],
    'Thumbnail': [
        {
            url: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1000&q=80',
            label: 'Thumbnail YouTube & Reels',
        },
    ],
    'Color Grading': [
        {
            url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1000&q=80',
            label: 'Color Grading Estetik',
        },
    ],
    'Remove Background': [
        {
            url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
            label: 'Foto Produk Bersih',
        },
    ],
    'Thumbnail 5': [
        {
            url: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket 5 Thumbnail Seragam',
        },
    ],
    'Thumbnail 10': [
        {
            url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket 10 Thumbnail Hemat',
        },
    ],
    'Foto Produk': [
        {
            url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket 20 Foto Produk',
        },
    ],
    'Kreator YouTube': [
        {
            url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80',
            label: 'Branding Channel YouTube',
        },
    ],
    'Brand UMKM': [
        {
            url: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Branding UMKM',
        },
    ],

    // --- SEWA PERALATAN ---
    'Tripod / Stand HP & Kamera': [
        {
            url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
            label: 'Tripod & Stand Stabil',
        },
    ],
    'Mic Clip-on': [
        {
            url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80',
            label: 'Mic Clip-on Wireless',
        },
    ],
    'Ring Light': [
        {
            url: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=1000&q=80',
            label: 'Ring Light Studio',
        },
    ],
    'Mic Kondensor + Stand': [
        {
            url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80',
            label: 'Mic Kondensor Podcast',
        },
    ],
    'Softbox / Lighting Studio': [
        {
            url: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=1000&q=80',
            label: 'Lighting Softbox Profesional',
        },
    ],
    'Studio Mini': [
        {
            url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Studio Mini',
        },
    ],
    'Podcast / Konten': [
        {
            url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Podcast 2 Orang',
        },
    ],
    'Mingguan': [
        {
            url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Sewa Mingguan',
        },
    ],

    // --- DOKUMEN & AKADEMIK ---
    'CV ATS': [
        {
            url: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80',
            label: 'Desain CV ATS Friendly',
        },
    ],
    'CV ATS Bilingual': [
        {
            url: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80',
            label: 'CV ATS Indonesia & Inggris',
        },
    ],
    'Presentasi Basic': [
        {
            url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1000&q=80',
            label: 'Slide Presentasi Rapi',
        },
    ],
    'Presentasi Custom': [
        {
            url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80',
            label: 'Slide Infografis & Animasi',
        },
    ],
    'Makalah': [
        {
            url: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1000&q=80',
            label: 'Penyusunan & Format Makalah',
        },
    ],
    'Cek Plagiasi': [
        {
            url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80',
            label: 'Laporan Cek Plagiasi',
        },
    ],
    'Karier': [
        {
            url: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Karier Lengkap',
        },
    ],
    'Presentasi 15 Slide': [
        {
            url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket 15 Slide Presentasi',
        },
    ],
    'Makalah Lengkap': [
        {
            url: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1000&q=80',
            label: 'Paket Makalah + PPT + Plagiasi',
        },
    ],
};

/**
 * Ambil daftar contoh foto untuk item katalog dari pusat data `siteContent.js`.
 * Jika paket belum terdaftar di `KATALOG_PACKAGE_THUMBNAILS`, otomatis pakai
 * thumbnail default kategori agar tidak ada kotak kosong.
 */
export function getServiceExamples(item, categoryId) {
    if (KATALOG_PACKAGE_THUMBNAILS[item.package]?.length) {
        return KATALOG_PACKAGE_THUMBNAILS[item.package];
    }
    const existing = (item.examples || []).filter(
        (ex) => ex?.url && !ex.url.includes('placeholder.svg')
    );
    if (existing.length > 0) {
        return existing;
    }
    return KATALOG_CATEGORY_DEFAULTS[categoryId] || [
        { url: HOME_SERVICE_THUMBNAILS.default, label: item.package },
    ];
}

/**
 * ============================================================================
 * 3. DATA PORTOFOLIO (THUMBNAIL + DETAIL + LINK FILE ASLI YANG BISA DIAKSES)
 * ============================================================================
 * Semua link `thumbnail` & `originalFileUrl` menggunakan sumber publik yang
 * aktif (Google Cloud Storage, Unsplash HD, W3C PDF, Web.dev) sehingga bisa
 * langsung dibuka tanpa error. Ganti dengan link karya asli Anda kapan saja.
 */
export const PORTFOLIO_FILTERS = [
    'Semua',
    'Video & Film',
    'Website & Aplikasi',
    'Desain & Foto',
    'Sewa Peralatan',
    'Dokumen & Akademik',
];

export const PORTFOLIO_ITEMS = [
    {
        id: 1,
        title: 'Reels Promo Kuliner UMKM',
        category: 'Video & Film',
        badge: 'Paket Video Plus · 2 Hari',
        client: 'Kopi Senja Nusantara',
        year: '2026',
        duration: '2 Hari Pengerjaan',
        thumbnail:
            'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80',
        description:
            'Editing 3 video Reels short-form untuk promosi menu baru brand kuliner lokal. Menggunakan transisi dinamis mengikuti beat, subtitle otomatis, dan hook visual di 3 detik pertama agar retensi penonton tinggi.',
        deliverables: [
            '3 video vertikal 1080×1920 (60fps)',
            'Subtitle dinamis & sound design',
            'Color grading tone hangat kuliner',
            'Revisi 3x sampai siap upload',
        ],
        tools: ['Adobe Premiere Pro', 'After Effects', 'CapCut'],
        fileType: 'video',
        originalFileLabel: 'Putar File Video Asli (MP4)',
        originalFileUrl:
            'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
        id: 2,
        title: 'Landing Page Startup Mahasiswa',
        category: 'Website & Aplikasi',
        badge: 'Paket Landing Page · 5 Hari',
        client: 'CampusFlow App',
        year: '2026',
        duration: '5 Hari Pengerjaan',
        thumbnail:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
        description:
            'Landing page responsif super cepat untuk startup kampus — lengkap dengan hero section, showcase fitur, tabel harga, dan integrasi WhatsApp. Skor performa tinggi di HP, tablet, maupun laptop.',
        deliverables: [
            'Desain responsif (HP, Tablet, Laptop)',
            'Integrasi tombol CTA WhatsApp',
            'Optimasi kecepatan & SEO dasar',
            'Deploy siap pakai',
        ],
        tools: ['React.js', 'Tailwind CSS', 'Figma'],
        fileType: 'website',
        originalFileLabel: 'Buka Website Demo Asli',
        originalFileUrl: 'https://web.dev/',
    },
    {
        id: 3,
        title: 'Logo & Identity UMKM Batik',
        category: 'Desain & Foto',
        badge: 'Paket Logo Standard · 3 Hari',
        client: 'Batik Sekar Arum',
        year: '2026',
        duration: '3 Hari Pengerjaan',
        thumbnail:
            'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80',
        description:
            'Perancangan identitas visual modern-minimalis dengan sentuhan motif batik tradisional. Mencakup logo utama, variasi warna, kartu nama, dan mockup kemasan siap cetak.',
        deliverables: [
            'File master vector (SVG, AI, PDF)',
            'File PNG transparan resolusi tinggi',
            'Palet warna & panduan tipografi',
            'Mockup kemasan & kartu nama',
        ],
        tools: ['Figma', 'Affinity Designer', 'Adobe Photoshop'],
        fileType: 'image',
        originalFileLabel: 'Lihat File Desain Asli (HD)',
        originalFileUrl:
            'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1800&q=90',
    },
    {
        id: 4,
        title: 'Paket Sewa Studio & Audio Vlog',
        category: 'Sewa Peralatan',
        badge: 'Paket Studio Mini · 2 Hari',
        client: 'Tim Dokumentasi BEM',
        year: '2026',
        duration: 'Sewa 2 Hari',
        thumbnail:
            'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
        description:
            'Penyewaan kit kamera, tripod stabil, mic kondensor, dan lighting softbox untuk liputan acara kampus. Termasuk panduan setup cepat dan dukungan via WhatsApp selama masa sewa.',
        deliverables: [
            'Tripod & stand kamera kokoh',
            '2x Mic kondensor + pop filter',
            'Lighting softbox studio',
            'Gratis panduan setup & cek fungsi',
        ],
        tools: ['Audio Condenser Kit', 'Softbox LED', 'Tripod Pro'],
        fileType: 'image',
        originalFileLabel: 'Lihat Foto Paket Asli (HD)',
        originalFileUrl:
            'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1800&q=90',
    },
    {
        id: 5,
        title: 'Laporan & Presentasi Tugas Akhir',
        category: 'Dokumen & Akademik',
        badge: 'Paket Makalah Lengkap · 3 Hari',
        client: 'Mahasiswa Teknik Informatika',
        year: '2026',
        duration: '3 Hari Pengerjaan',
        thumbnail:
            'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=900&q=80',
        description:
            'Perapian format laporan akhir sesuai pedoman kampus, daftar isi otomatis, sitasi konsisten, slide presentasi sidang 15 halaman, serta laporan hasil cek plagiasi.',
        deliverables: [
            'Dokumen rapi sesuai pedoman kampus (DOCX & PDF)',
            '15 slide presentasi sidang siap tampil',
            'Laporan hasil pengecekan plagiasi',
            'Revisi penyesuaian catatan pembimbing',
        ],
        tools: ['Google Docs', 'Microsoft Word', 'Canva'],
        fileType: 'pdf',
        originalFileLabel: 'Buka File Dokumen Asli (PDF)',
        originalFileUrl:
            'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    },
    {
        id: 6,
        title: 'Video Profil Organisasi & Event',
        category: 'Video & Film',
        badge: 'Paket Company Profile · 7 Hari',
        client: 'Komunitas Kreatif Muda',
        year: '2026',
        duration: '7 Hari Pengerjaan',
        thumbnail:
            'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80',
        description:
            'Video profil berdurasi 3 menit lengkap dengan alur narasi, b-roll sinematik, motion graphic lower-third, dan color grading konsisten untuk kebutuhan branding & sponsorship.',
        deliverables: [
            'Master video 4K & Full HD (MP4)',
            'Motion graphic intro & lower-third',
            'Audio mixing & background music bebas hak cipta',
            'Versi teaser 30 detik untuk Instagram',
        ],
        tools: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve'],
        fileType: 'video',
        originalFileLabel: 'Putar File Video Asli (MP4)',
        originalFileUrl:
            'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    },
    {
        id: 7,
        title: 'Dashboard Sistem Informasi Absensi',
        category: 'Website & Aplikasi',
        badge: 'Paket Sistem Informasi · 14 Hari',
        client: 'SMK Harapan Bangsa',
        year: '2026',
        duration: '14 Hari Pengerjaan',
        thumbnail:
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
        description:
            'Aplikasi web absensi berbasis QR code dengan dashboard real-time untuk admin dan guru. Dilengkapi hak akses multi-role, rekap otomatis bulanan, dan export laporan PDF.',
        deliverables: [
            'Login multi-role (Admin, Guru, Siswa)',
            'Scan QR absensi langsung dari HP',
            'Rekap otomatis & export PDF/Excel',
            'Dokumentasi penggunaan lengkap',
        ],
        tools: ['Laravel', 'React.js', 'Tailwind CSS', 'MySQL'],
        fileType: 'website',
        originalFileLabel: 'Buka Demo Sistem Asli',
        originalFileUrl: 'https://developers.google.com/',
    },
    {
        id: 8,
        title: 'Retouch & Foto Produk Kosmetik',
        category: 'Desain & Foto',
        badge: 'Paket Foto Produk · 1 Hari',
        client: 'Lumina Skincare ID',
        year: '2026',
        duration: '1 Hari Pengerjaan',
        thumbnail:
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        description:
            'Editing 20 foto produk kosmetik mencakup pembersihan background presisi, penyesuaian warna produk agar natural, dan sharpening siap upload ke Shopee, Tokopedia, dan Instagram.',
        deliverables: [
            '20 foto produk high-resolution (JPG & PNG)',
            'Remove background rapi + shadow natural',
            'Color grading konsisten satu katalog',
            'Format ukuran khusus marketplace',
        ],
        tools: ['Adobe Photoshop', 'Lightroom', 'Canva'],
        fileType: 'image',
        originalFileLabel: 'Lihat File Foto Asli (HD)',
        originalFileUrl:
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1800&q=90',
    },
];

/**
 * ============================================================================
 * 4. TESTIMONI KLIEN
 * ============================================================================
 */
export const TESTIMONIALS = [
    {
        rating: 5,
        quote:
            'Landing page startup saya jadi dalam 5 hari, lebih cepat dari estimasi. Timnya komunikatif dan mau revisi sampai puas. Recommended untuk mahasiswa yang butuh website tapi budget terbatas.',
        name: 'Raka Pratama',
        role: 'Mahasiswa — Klien Website',
    },
    {
        rating: 5,
        quote:
            'Sewa kameranya gampang, ada panduan pakainya juga. Alatnya masih mulus dan suaranya jernih banget. Harga jauh lebih ramah buat kantong mahasiswa.',
        name: 'Salsa Maharani',
        role: 'Mahasiswa — Klien Sewa Alat',
    },
    {
        rating: 5,
        quote:
            'Awalnya ragu minta bantu rapikan laporan TA, tapi prosesnya transparan dan cepat. Deadline aman, dosen approve tanpa banyak catatan.',
        name: 'Fajar Nugraha',
        role: 'Mahasiswa — Klien Dokumen',
    },
];

/**
 * ============================================================================
 * 5. DAFTAR 5 LAYANAN UTAMA (BERANDA) — BAHASA SEDERHANA UNTUK ORANG AWAM
 * ============================================================================
 */
export const HOME_SERVICE_LIST = [
    {
        id: 'video',
        name: 'Edit Video & Konten',
        badge: 'Video & Film',
        startPrice: 'Mulai Rp 40.000',
        desc: 'Edit video TikTok, Reels, tugas kuliah, company profile, hingga highlight acara agar rapi dan enak ditonton.',
        bestFor: 'Kreator, UMKM, Tugas Kuliah, Acara',
    },
    {
        id: 'website',
        name: 'Buat Website & Aplikasi',
        badge: 'Website & App',
        startPrice: 'Mulai Rp 100.000',
        desc: 'Buat halaman promosi, website usaha, toko online, portofolio, aplikasi Android, sampai proyek Arduino.',
        bestFor: 'Usaha UMKM, Startup, Mahasiswa IT',
    },
    {
        id: 'desain',
        name: 'Desain Logo, Poster & Edit Foto',
        badge: 'Desain & Foto',
        startPrice: 'Mulai Rp 10.000',
        desc: 'Desain logo usaha, poster promo, daftar menu, thumbnail YouTube, edit warna foto, dan hapus background.',
        bestFor: 'UMKM Kuliner, Online Shop, YouTuber',
    },
    {
        id: 'sewa',
        name: 'Sewa Alat Konten & Studio',
        badge: 'Sewa Peralatan',
        startPrice: 'Mulai Rp 5.000/hari',
        desc: 'Sewa tripod, mic clip-on, mic podcast, ring light, dan lampu studio — langsung siap pakai tanpa perlu beli mahal.',
        bestFor: 'Syuting Tugas, Podcast, Foto Produk',
    },
    {
        id: 'dokumen',
        name: 'Bantuan CV, PPT & Dokumen',
        badge: 'Dokumen & Akademik',
        startPrice: 'Mulai Rp 10.000',
        desc: 'Pembuatan CV kerja rapi, desain slide presentasi menarik, perapian makalah, dan cek plagiasi.',
        bestFor: 'Mahasiswa, Pelamar Kerja, Umum',
    },
];

/**
 * ============================================================================
 * 6. FAQ DENGAN JAWABAN LENGKAP & JELAS (UNTUK ORANG AWAM)
 * ============================================================================
 */
export const FAQ_ITEMS = [
    {
        q: 'Apakah boleh tanya-tanya dulu sebelum memesan?',
        a: 'Tentu saja! Konsultasi via WhatsApp 100% gratis. Ceritakan saja kebutuhan dan budget Anda, admin kami bantu pilihkan paket yang paling pas tanpa paksaan.',
    },
    {
        q: 'Bagaimana cara pembayarannya? Harus langsung lunas?',
        a: 'Tidak harus langsung bayar saat chat. Setelah konsep & harga disepakati, untuk proyek di bawah Rp 300.000 pembayaran dilakukan sesuai kesepakatan, sedangkan proyek di atas Rp 300.000 cukup DP 50% di awal atau bisa dicicil 2 kali.',
    },
    {
        q: 'Kalau hasilnya masih ada yang kurang pas, apakah bisa revisi?',
        a: 'Bisa! Setiap paket sudah termasuk kuota revisi (bahkan di Paket Max revisi sampai puas). Anda tinggal kirim catatan bagian mana yang mau diperbaiki lewat WhatsApp.',
    },
    {
        q: 'Apakah ada diskon untuk mahasiswa atau pelanggan lama?',
        a: 'Ada! Mahasiswa cukup kirim foto KTM untuk dapat diskon 10%. Pelanggan yang pesan ulang dapat diskon 5%, dan ajak teman masing-masing dapat potongan Rp 5.000.',
    },
    {
        q: 'Bagaimana alur pemesanannya dari awal sampai selesai?',
        a: 'Sangat mudah: (1) Pilih kategori layanan & klik paket yang diinginkan, (2) Klik tombol Pesan via WhatsApp, (3) Diskusikan kebutuhan & jadwal bersama admin, (4) Kami kerjakan, kirim hasil, revisi bila perlu, selesai!',
    },
];
