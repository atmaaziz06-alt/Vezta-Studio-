import React, { useRef, useState } from 'react';

const CATEGORY_STYLES = {
    video: {
        bg: 'from-[#0D1526] via-[#192A4A] to-[#0C1220]',
        glow: 'rgba(198, 167, 110, 0.34)',
        accent: 'text-champagne',
        pill: 'Video & Film',
    },
    website: {
        bg: 'from-[#0C1424] via-[#172B42] to-[#0B121F]',
        glow: 'rgba(110, 195, 235, 0.28)',
        accent: 'text-champagne-light',
        pill: 'Website & Aplikasi',
    },
    desain: {
        bg: 'from-[#1B1424] via-[#2F203E] to-[#0E1320]',
        glow: 'rgba(218, 182, 130, 0.34)',
        accent: 'text-champagne',
        pill: 'Desain & Foto',
    },
    sewa: {
        bg: 'from-[#161922] via-[#2A3040] to-[#0C1220]',
        glow: 'rgba(198, 167, 110, 0.32)',
        accent: 'text-champagne-light',
        pill: 'Sewa Peralatan',
    },
    dokumen: {
        bg: 'from-[#101D24] via-[#1D3844] to-[#0C1220]',
        glow: 'rgba(155, 210, 192, 0.28)',
        accent: 'text-champagne',
        pill: 'Dokumen & Akademik',
    },
};

const BURST_ANGLES = [0, 60, 120, 180, 240, 300];

/**
 * Mapping 1-ke-1 setiap paket di Katalog & Beranda ke ikon unik yang relevan.
 * Dijamin tidak ada dua paket dalam kategori yang sama memakai ikon kembar.
 */
const EXACT_PACKAGE_ICONS = {
    // --- VIDEO & FILM (12 paket — 12 ikon unik) ---
    'Paket Starter': 'scissorsFilm',
    'Paket Plus': 'reelsFlash',
    'Paket Max': 'crownCinema',
    'Highlight Wedding / Event': 'clapperHeart',
    'Company Profile': 'buildingFilm',
    'Video AI 3D — Intro / Logo Reveal': 'prismReveal',
    'Video AI 3D — Produk': 'box3dOrbit',
    'Video AI 3D — Animasi Karakter': 'robotCharacter',
    'Konten Hemat': 'videoStack',
    'Kreator': 'creatorPlay',
    'UMKM Promo': 'megaphoneAd',
    'Video Custom': 'sliders',

    // --- WEBSITE & APLIKASI (15 paket — 15 ikon unik) ---
    'Landing Page': 'rocketWeb',
    'Website Portofolio': 'portfolioGrid',
    'Website Company Profile': 'globeOffice',
    'Toko Online': 'shopCart',
    'Sistem Informasi': 'dashboard',
    'Aplikasi Android': 'mobile',
    'Arduino Sederhana': 'chip',
    'Arduino Lengkap': 'circuitBoard',
    'Desain UI Website / App': 'layoutFigma',
    'Aplikasi / Website Premium': 'gemKey',
    'UMKM Online': 'storefrontWeb',
    'Arduino Tugas Kuliah': 'gradChip',
    'Tugas Akhir IT': 'codeThesis',
    'Domain & Hosting 1 Tahun': 'server',
    'Maintenance': 'wrenchShield',

    // --- DESAIN & FOTO (13 paket — 13 ikon unik) ---
    'Logo Basic': 'pen',
    'Logo Standard': 'bezierCurve',
    'Logo Premium': 'brandBook',
    'Poster / Flyer': 'posterFrame',
    'Desain Menu': 'menuFork',
    'Thumbnail': 'clickThumb',
    'Color Grading': 'colorWheel',
    'Remove Background': 'magicCutout',
    'Thumbnail 5': 'thumbPack5',
    'Thumbnail 10': 'thumbPack10',
    'Foto Produk': 'productLens',
    'Kreator YouTube': 'ytChannel',
    'Brand UMKM': 'brandKitBox',

    // --- SEWA PERALATAN (12 paket — 12 ikon unik) ---
    'Tripod / Stand HP & Kamera': 'tripod',
    'Mic Clip-on': 'lavalierMic',
    'Ring Light': 'ringLight',
    'Mic Kondensor + Stand': 'mic',
    'Softbox / Lighting Studio': 'softbox',
    'Studio Mini': 'studioKit',
    'Podcast / Konten': 'headphonesMic',
    'Mingguan': 'calendarWeek',
    'Jaminan KTP': 'idCard',
    'Denda Terlambat': 'clockAlert',
    'Kerusakan / Kehilangan': 'shieldCheck',
    'Sewa Setengah Hari (maks. 6 jam)': 'halfClock',

    // --- DOKUMEN & AKADEMIK (9 paket — 9 ikon unik) ---
    'CV ATS': 'cv',
    'CV ATS Bilingual': 'bilingualCv',
    'Presentasi Basic': 'slides',
    'Presentasi Custom': 'chartSlides',
    'Makalah': 'doc',
    'Cek Plagiasi': 'magnifyCheck',
    'Karier': 'briefcaseStar',
    'Presentasi 15 Slide': 'slideDeck',
    'Makalah Lengkap': 'gradBundle',

    // --- BERANDA (6 kartu utama) ---
    'Edit Video & Konten': 'reelsFlash',
    'Buat Website & Aplikasi': 'codeThesis',
    'Desain Logo, Poster & Edit Foto': 'bezierCurve',
    'Sewa Alat Konten & Studio': 'studioKit',
    'Bantuan CV, PPT & Dokumen': 'gradBundle',
    'Konsultasi & Custom': 'chatSpark',
};

export function resolveServiceIconType(name = '', categoryId = '') {
    if (EXACT_PACKAGE_ICONS[name]) {
        return EXACT_PACKAGE_ICONS[name];
    }

    const n = name.toLowerCase();
    const c = (categoryId || '').toLowerCase();
    if (n.includes('konsultasi')) return 'chatSpark';
    if (c === 'video') return 'reelsFlash';
    if (c === 'website') return 'rocketWeb';
    if (c === 'desain') return 'pen';
    if (c === 'sewa') return 'studioKit';
    if (c === 'dokumen') return 'doc';
    return 'chatSpark';
}

export function ServiceGlyph({ type, className = 'h-11 w-11' }) {
    const s = {
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
    };

    switch (type) {
        /* ==================== VIDEO & FILM (12) ==================== */
        case 'scissorsFilm': // Paket Starter — potong & rapikan klip
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="4" y="7" width="20" height="22" rx="3" />
                    <path d="M9 7V29M4 12.5H9M4 18H9M4 23.5H9" />
                    <g className="svc-part-tilt">
                        <circle cx="24" cy="25" r="2.6" />
                        <circle cx="30" cy="25" r="2.6" />
                        <path d="M25.5 22.8L30.5 13M28.5 22.8L23.5 13" />
                    </g>
                </svg>
            );
        case 'reelsFlash': // Paket Plus — Reels/TikTok + efek flash glitch
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="9" y="4" width="18" height="28" rx="4" />
                    <path d="M9 10H27M9 26H27" />
                    <path className="svc-part-pop" d="M19.5 12.5L14.5 18.5H18.5L16.5 23.5L22 17.5H18L19.5 12.5Z" fill="currentColor" stroke="none" />
                    <path className="svc-sparkle" d="M30 8L31 10L33 11L31 12L30 14L29 12L27 11L29 10Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'crownCinema': // Paket Max — Full Service 4K premium + mahkota
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M10 12L12.5 6.5L18 10L23.5 6.5L26 12Z" />
                    <rect x="4" y="14" width="28" height="17" rx="3.5" />
                    <path className="svc-part-pop" d="M15.5 18.5L22.5 22.5L15.5 26.5Z" fill="currentColor" stroke="none" />
                    <circle className="svc-sparkle" cx="30" cy="8" r="1.8" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'clapperHeart': // Highlight Wedding / Event
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="5" y="14" width="26" height="17" rx="3" />
                    <g className="svc-part-tilt">
                        <path d="M5 14L30 8L31.5 13L6.5 19Z" />
                        <path d="M12 12.2L14.5 16.8M20 10.4L22.5 15" />
                    </g>
                    <path className="svc-part-pop" d="M18 26.8C18 26.8 13.5 23.8 13.5 21C13.5 19.6 14.6 18.6 15.9 18.6C16.8 18.6 17.6 19.1 18 19.8C18.4 19.1 19.2 18.6 20.1 18.6C21.4 18.6 22.5 19.6 22.5 21C22.5 23.8 18 26.8 18 26.8Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'buildingFilm': // Company Profile video
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M6 30V9L18 5V30M18 13H29V30M4 30H32" />
                    <path d="M10 13H14M10 18H14M10 23H14" />
                    <path className="svc-part-pop" d="M22 18.5L26.5 21.5L22 24.5Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'prismReveal': // Video AI 3D — Intro / Logo Reveal
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-pop">
                        <polygon points="18,5 29,15 18,31 7,15" />
                        <path d="M7 15H29M18 5L14 15L18 31L22 15L18 5" />
                    </g>
                    <path className="svc-sparkle" d="M6 7L7 9L9 10L7 11L6 13L5 11L3 10L5 9Z" fill="currentColor" stroke="none" />
                    <path className="svc-sparkle" d="M30 6L30.8 8L32.8 8.8L30.8 9.6L30 11.6L29.2 9.6L27.2 8.8L29.2 8Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'box3dOrbit': // Video AI 3D — Produk
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-tilt">
                        <polygon points="18,7 27,12 27,23 18,28 9,23 9,12" />
                        <path d="M9 12L18 17L27 12M18 17V28" />
                    </g>
                    <ellipse className="svc-part-pop" cx="18" cy="24.5" rx="14" ry="4.5" strokeDasharray="3 2.5" />
                </svg>
            );
        case 'robotCharacter': // Video AI 3D — Animasi Karakter
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path d="M18 5V9" />
                    <circle className="svc-sparkle" cx="18" cy="4.5" r="1.8" fill="currentColor" stroke="none" />
                    <rect className="svc-part-lift" x="7" y="9" width="22" height="19" rx="6" />
                    <circle className="svc-part-pop" cx="13.5" cy="17.5" r="2.2" fill="currentColor" stroke="none" />
                    <circle className="svc-part-pop" cx="22.5" cy="17.5" r="2.2" fill="currentColor" stroke="none" />
                    <path d="M14 23C15.5 24.5 20.5 24.5 22 23" />
                    <path d="M4 17V21M32 17V21" />
                </svg>
            );
        case 'videoStack': // Konten Hemat — 5 video pendek bertumpuk
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-left" x="4" y="12" width="19" height="17" rx="3" />
                    <path className="svc-part-right" d="M10 8H26A3 3 0 0 1 29 11V24" />
                    <path className="svc-part-lift" d="M14 5H29A3 3 0 0 1 32 8V20" />
                    <path className="svc-part-pop" d="M11.5 17.5L16.5 20.5L11.5 23.5Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'creatorPlay': // Kreator — 10 video + subtitle
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="4" y="6" width="28" height="18" rx="3.5" />
                    <path className="svc-part-pop" d="M15.5 11.5L22 15L15.5 18.5Z" fill="currentColor" stroke="none" />
                    <rect className="svc-part-lift" x="8" y="27" width="20" height="4.5" rx="2" />
                    <path d="M12 29.2H18M21 29.2H24" />
                </svg>
            );
        case 'megaphoneAd': // UMKM Promo — video iklan promosi
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-tilt">
                        <path d="M6 15H11L23 9V25L11 19H6A2 2 0 0 1 4 17V17A2 2 0 0 1 6 15Z" />
                        <path d="M10 19L12.5 27H16L14 19" />
                    </g>
                    <path className="svc-wave svc-wave-1" d="M27 13C28.8 14.8 28.8 19.2 27 21" />
                    <path className="svc-wave svc-wave-2" d="M30.5 10.5C33.2 13.5 33.2 20.5 30.5 23.5" />
                </svg>
            );
        case 'sliders': // Video Custom
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path d="M6 11H30M6 18H30M6 25H30" />
                    <circle className="svc-part-right" cx="13" cy="11" r="3" fill="currentColor" />
                    <circle className="svc-part-left" cx="23" cy="18" r="3" fill="currentColor" />
                    <circle className="svc-part-right" cx="16" cy="25" r="3" fill="currentColor" />
                </svg>
            );

        /* ==================== WEBSITE & APLIKASI (15) ==================== */
        case 'rocketWeb': // Landing Page — meluncur & konversi tinggi
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-lift">
                        <path d="M21 6C26 6 29.5 9.5 29.5 14.5C29.5 18 24 23 19 26L10 17C13 12 17.5 6 21 6Z" />
                        <circle cx="22.5" cy="13.5" r="2.2" fill="currentColor" stroke="none" />
                        <path d="M11 18L6 20L10 24M18 25L16 30L12 26" />
                    </g>
                    <path className="svc-sparkle" d="M6 29L10 25M9 31L12 28" />
                </svg>
            );
        case 'portfolioGrid': // Website Portofolio
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="4" y="6" width="28" height="24" rx="3.5" />
                    <path d="M4 12H32" />
                    <circle className="svc-part-pop" cx="11" cy="18" r="2.5" />
                    <path d="M8 24.5C8 22.8 14 22.8 14 24.5" />
                    <rect className="svc-part-lift" x="18" y="15.5" width="4.5" height="4.5" rx="1" />
                    <rect className="svc-part-lift" x="24.5" y="15.5" width="4.5" height="4.5" rx="1" />
                    <rect className="svc-part-pop" x="18" y="22" width="11" height="4" rx="1" />
                </svg>
            );
        case 'globeOffice': // Website Company Profile
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <circle className="svc-part-spin" cx="18" cy="18" r="12" />
                    <ellipse cx="18" cy="18" rx="5.5" ry="12" />
                    <path d="M6.5 18H29.5M9 12H27M9 24H27" />
                </svg>
            );
        case 'shopCart': // Toko Online
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M8 13H28L26 30H10Z" />
                    <path d="M13 13V10A5 5 0 0 1 23 10V13" />
                    <path className="svc-part-pop" d="M14.5 21L17 23.5L22 18.5" strokeWidth="2.1" />
                </svg>
            );
        case 'dashboard': // Sistem Informasi
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="4" y="6" width="28" height="24" rx="4" />
                    <path className="svc-wave svc-wave-1" d="M11 24V17" strokeWidth="2.8" />
                    <path className="svc-wave svc-wave-2" d="M18 24V13" strokeWidth="2.8" />
                    <path className="svc-wave svc-wave-3" d="M25 24V15" strokeWidth="2.8" />
                </svg>
            );
        case 'mobile': // Aplikasi Android
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="10" y="4" width="16" height="28" rx="3.5" />
                    <path d="M15 8H21" />
                    <circle cx="18" cy="27.5" r="1.4" fill="currentColor" stroke="none" />
                    <rect className="svc-part-pop" x="13.5" y="12.5" width="4" height="4" rx="1" />
                    <rect className="svc-part-pop" x="18.5" y="12.5" width="4" height="4" rx="1" />
                    <rect x="13.5" y="18.5" width="9" height="4.5" rx="1" />
                </svg>
            );
        case 'chip': // Arduino Sederhana
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="10" y="10" width="16" height="16" rx="2.5" />
                    <rect className="svc-part-pop" x="14.5" y="14.5" width="7" height="7" rx="1" fill="currentColor" stroke="none" />
                    <path className="svc-sparkle" d="M14 5V10M22 5V10M14 26V31M22 26V31M5 14H10M5 22H10M26 14H31M26 22H31" />
                </svg>
            );
        case 'circuitBoard': // Arduino Lengkap — skema + dokumentasi
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="5" y="6" width="26" height="24" rx="3.5" />
                    <path d="M10 12H16L19 16H25M10 24H17L21 20H25" />
                    <circle className="svc-part-pop" cx="10" cy="12" r="2" fill="currentColor" stroke="none" />
                    <circle className="svc-part-pop" cx="25" cy="16" r="2" fill="currentColor" stroke="none" />
                    <circle className="svc-part-pop" cx="10" cy="24" r="2" fill="currentColor" stroke="none" />
                    <circle className="svc-part-pop" cx="25" cy="20" r="2" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'layoutFigma': // Desain UI Website / App
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="5" y="6" width="26" height="24" rx="3.5" />
                    <path d="M5 13H31M14 13V30" />
                    <rect className="svc-part-pop" x="18" y="17" width="9" height="9" rx="1.5" />
                </svg>
            );
        case 'gemKey': // Aplikasi / Website Premium
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-lift">
                        <polygon points="11,8 25,8 31,15 18,29 5,15" />
                        <path d="M5 15H31M11 8L14 15L18 29L22 15L25 8" />
                    </g>
                    <circle className="svc-sparkle" cx="18" cy="4.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'storefrontWeb': // UMKM Online — paket toko + domain
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M5 14L8 7H28L31 14" />
                    <path d="M5 14A3.2 3.2 0 0 0 11.5 14A3.2 3.2 0 0 0 18 14A3.2 3.2 0 0 0 24.5 14A3.2 3.2 0 0 0 31 14" />
                    <path d="M7 17V29H29V17M14 29V22H22V29" />
                </svg>
            );
        case 'gradChip': // Arduino Tugas Kuliah
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-lift">
                        <polygon points="18,5 31,11 18,17 5,11" />
                        <path d="M10 13.5V19C10 21 13.5 22.5 18 22.5C22.5 22.5 26 21 26 19V13.5" />
                    </g>
                    <path className="svc-part-pop" d="M12 27H24M15 24V30M21 24V30" />
                </svg>
            );
        case 'codeThesis': // Tugas Akhir IT
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="4" y="6" width="28" height="24" rx="4" />
                    <path d="M4 12H32" />
                    <circle cx="8.5" cy="9" r="1" fill="currentColor" stroke="none" />
                    <circle cx="12" cy="9" r="1" fill="currentColor" stroke="none" />
                    <path className="svc-part-left" d="M14 17L10 21L14 25" />
                    <path className="svc-part-right" d="M22 17L26 21L22 25" />
                    <path className="svc-part-tilt" d="M19.5 16L16.5 26" />
                </svg>
            );
        case 'server': // Domain & Hosting 1 Tahun
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="6" y="7" width="24" height="9" rx="2.5" />
                    <rect x="6" y="20" width="24" height="9" rx="2.5" />
                    <circle className="svc-sparkle" cx="11" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
                    <circle className="svc-sparkle" cx="11" cy="24.5" r="1.5" fill="currentColor" stroke="none" />
                    <path d="M17 11.5H25M17 24.5H25" />
                </svg>
            );
        case 'wrenchShield': // Maintenance
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path d="M18 4L29 9V18C29 25 24 29.5 18 32C12 29.5 7 25 7 18V9Z" />
                    <path className="svc-part-tilt" d="M21.5 13.5A3.2 3.2 0 0 0 17.3 17.7L13.5 21.5A1.3 1.3 0 0 0 15.3 23.3L19.1 19.5A3.2 3.2 0 0 0 23.3 15.3L21.5 17.1L19.7 15.3L21.5 13.5Z" />
                </svg>
            );

        /* ==================== DESAIN & FOTO (13) ==================== */
        case 'pen': // Logo Basic
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-tilt">
                        <path d="M21 6L30 15L15 30H6V21Z" />
                        <path d="M17.5 9.5L26.5 18.5" />
                    </g>
                    <path className="svc-sparkle" d="M9 5.5L10 8L12.5 9L10 10L9 12.5L8 10L5.5 9L8 8Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'bezierCurve': // Logo Standard (vector SVG/AI)
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path d="M7 27C7 15 13 10 18 10C23 10 29 15 29 27" />
                    <path className="svc-part-lift" d="M8 10H28" strokeDasharray="2.5 2.5" />
                    <circle className="svc-part-left" cx="8" cy="10" r="2.2" fill="currentColor" stroke="none" />
                    <circle className="svc-part-right" cx="28" cy="10" r="2.2" fill="currentColor" stroke="none" />
                    <rect className="svc-part-pop" x="15.5" y="7.5" width="5" height="5" rx="1" fill="currentColor" stroke="none" />
                    <rect x="4.5" y="25" width="5" height="5" rx="1" />
                    <rect x="26.5" y="25" width="5" height="5" rx="1" />
                </svg>
            );
        case 'brandBook': // Logo Premium + panduan brand
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M7 6H25A3 3 0 0 1 28 9V29H10A3 3 0 0 0 7 31V6Z" />
                    <path d="M7 26H28" />
                    <circle className="svc-part-pop" cx="17.5" cy="15.5" r="4" />
                    <path className="svc-sparkle" d="M17.5 13.2L18.2 14.8L19.8 15.5L18.2 16.2L17.5 17.8L16.8 16.2L15.2 15.5L16.8 14.8Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'posterFrame': // Poster / Flyer
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="8" y="4" width="20" height="28" rx="3" />
                    <path d="M12 10H24" strokeWidth="2.2" />
                    <rect className="svc-part-pop" x="12" y="14" width="12" height="9" rx="1.5" />
                    <path d="M12 27H20" />
                </svg>
            );
        case 'menuFork': // Desain Menu kuliner
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path d="M6 7L18 9.5L30 7V29L18 31.5L6 29V7Z" />
                    <path d="M18 9.5V31.5" />
                    <g className="svc-part-lift">
                        <path d="M12 14V24M10 14V18A2 2 0 0 0 14 18V14" />
                    </g>
                    <path className="svc-part-right" d="M22 15H26M22 19.5H26M22 24H25" />
                </svg>
            );
        case 'clickThumb': // Thumbnail YouTube/Reels
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="4" y="7" width="28" height="19" rx="3.5" />
                    <path d="M13 13L19 16.5L13 20Z" fill="currentColor" stroke="none" />
                    <path className="svc-part-pop" d="M22 19L30 23.5L26 25L24.5 29.5L22 19Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'colorWheel': // Color Grading foto
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-spin">
                        <circle cx="18" cy="13.5" r="6.5" />
                        <circle cx="13.5" cy="21.5" r="6.5" />
                        <circle cx="22.5" cy="21.5" r="6.5" />
                    </g>
                    <circle className="svc-part-pop" cx="18" cy="18.5" r="2" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'magicCutout': // Remove Background
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="5" y="6" width="18" height="18" rx="2.5" strokeDasharray="3 2.5" />
                    <g className="svc-part-tilt">
                        <path d="M17 29L29 17" strokeWidth="2.4" />
                        <path className="svc-sparkle" d="M28 7L29 9.5L31.5 10.5L29 11.5L28 14L27 11.5L24.5 10.5L27 9.5Z" fill="currentColor" stroke="none" />
                    </g>
                </svg>
            );
        case 'thumbPack5': // Thumbnail 5
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="4" y="10" width="22" height="16" rx="3" />
                    <path className="svc-part-right" d="M10 6H29A3 3 0 0 1 32 9V22" />
                    <text x="15" y="21.5" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="800" fontSize="10">
                        ×5
                    </text>
                </svg>
            );
        case 'thumbPack10': // Thumbnail 10
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="4" y="11" width="23" height="16" rx="3" />
                    <path className="svc-part-right" d="M9 7H29A3 3 0 0 1 32 10V23" />
                    <text x="15.5" y="22.5" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="800" fontSize="9.5">
                        ×10
                    </text>
                </svg>
            );
        case 'productLens': // Foto Produk — viewfinder studio + box produk
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-pop" d="M6 12V7H11M25 7H30V12M30 24V29H25M11 29H6V24" />
                    <g className="svc-part-lift">
                        <polygon points="18,11 24.5,14.5 24.5,21.5 18,25 11.5,21.5 11.5,14.5" />
                        <path d="M11.5 14.5L18 18L24.5 14.5M18 18V25" />
                    </g>
                </svg>
            );
        case 'ytChannel': // Kreator YouTube — banner + channel
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="4" y="6" width="28" height="12" rx="3" />
                    <path className="svc-part-pop" d="M16 9.5L21 12L16 14.5Z" fill="currentColor" stroke="none" />
                    <circle className="svc-part-lift" cx="11" cy="25" r="4" />
                    <path className="svc-part-right" d="M18 23.5H30M18 27.5H25" />
                </svg>
            );
        case 'brandKitBox': // Brand UMKM — logo + poster + menu
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <polygon className="svc-part-lift" points="18,5 31,12 18,19 5,12" />
                    <path d="M5 19L18 26L31 19" />
                    <path className="svc-part-pop" d="M5 25L18 32L31 25" />
                </svg>
            );

        /* ==================== SEWA PERALATAN (12) ==================== */
        case 'tripod': // Tripod / Stand HP & Kamera
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="11" y="5" width="14" height="9" rx="2" />
                    <circle cx="18" cy="9.5" r="2.2" />
                    <path d="M14 14H22M18 14V22" />
                    <path className="svc-part-pop" d="M18 19L9 31M18 19L27 31M18 22V31" />
                </svg>
            );
        case 'lavalierMic': // Mic Clip-on wireless
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="13" y="7" width="10" height="13" rx="3" />
                    <circle cx="18" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
                    <path d="M18 20V25C18 28 14 29 11 29" />
                    <path className="svc-wave svc-wave-1" d="M9 10.5C7.2 12 7.2 15 9 16.5" />
                    <path className="svc-wave svc-wave-2" d="M27 10.5C28.8 12 28.8 15 27 16.5" />
                </svg>
            );
        case 'ringLight': // Ring Light
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <circle className="svc-part-pop" cx="18" cy="15" r="8.5" strokeWidth="2.8" />
                    <path d="M18 23.5V31M13 31H23" />
                    <path className="svc-sparkle" d="M18 3V5M6 15H8M28 15H30M9.5 6.5L11 8M26.5 6.5L25 8" />
                </svg>
            );
        case 'mic': // Mic Kondensor + Stand
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="13" y="5" width="10" height="16" rx="5" />
                    <path d="M9 17A9 9 0 0 0 27 17M18 26V31M13 31H23" />
                    <path className="svc-wave svc-wave-1" d="M5 13V21" />
                    <path className="svc-wave svc-wave-2" d="M31 13V21" />
                </svg>
            );
        case 'softbox': // Softbox / Lighting Studio
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-tilt" d="M7 9H19L25 14V22L19 27H7V9Z" />
                    <path d="M13 27V31M9 31H17" />
                    <path className="svc-part-right" d="M28 12L32 10M28 18H33M28 24L32 26" />
                </svg>
            );
        case 'studioKit': // Studio Mini (kamera + lighting + audio)
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path d="M6 12H11L13 8H23L25 12H30A2 2 0 0 1 32 14V26A2 2 0 0 1 30 28H6A2 2 0 0 1 4 26V14A2 2 0 0 1 6 12Z" />
                    <circle className="svc-part-spin" cx="18" cy="20" r="5.5" strokeDasharray="4 2" />
                    <circle className="svc-part-pop" cx="18" cy="20" r="2.2" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'headphonesMic': // Podcast / Konten 2 orang
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M7 20V17A11 11 0 0 1 29 17V20" />
                    <rect x="5" y="19" width="5" height="9" rx="2.5" />
                    <rect x="26" y="19" width="5" height="9" rx="2.5" />
                    <path className="svc-wave svc-wave-1" d="M15 24V20" strokeWidth="2.2" />
                    <path className="svc-wave svc-wave-2" d="M18 25V18" strokeWidth="2.2" />
                    <path className="svc-wave svc-wave-3" d="M21 24V20" strokeWidth="2.2" />
                </svg>
            );
        case 'calendarWeek': // Mingguan (7 hari bayar 5 hari)
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect x="5" y="8" width="26" height="23" rx="3.5" />
                    <path d="M5 14.5H31M12 5V10M24 5V10" />
                    <text x="18" y="26" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="800" fontSize="11">
                        7D
                    </text>
                </svg>
            );
        case 'idCard': // Jaminan KTP
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="4" y="8" width="28" height="20" rx="3.5" />
                    <circle cx="12.5" cy="16.5" r="2.5" />
                    <path d="M8.5 23C8.5 21 16.5 21 16.5 23" />
                    <path className="svc-part-right" d="M20 15H28M20 19.5H26M20 23.5H24" />
                </svg>
            );
        case 'clockAlert': // Denda Terlambat
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <circle cx="18" cy="19" r="11" />
                    <path className="svc-part-tilt" d="M18 13V19L22.5 21.5" />
                    <path className="svc-part-lift" d="M7 9L11 6M29 9L25 6" />
                </svg>
            );
        case 'shieldCheck': // Kerusakan / Kehilangan
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M18 4L29 9V18C29 25 24 29.5 18 32C12 29.5 7 25 7 18V9Z" />
                    <path className="svc-part-pop" d="M13 18L16.5 21.5L23.5 14" strokeWidth="2.2" />
                </svg>
            );
        case 'halfClock': // Sewa Setengah Hari (6 jam)
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <circle cx="18" cy="18" r="12" />
                    <path className="svc-part-pop" d="M18 6A12 12 0 0 1 18 30Z" fill="currentColor" opacity="0.28" stroke="none" />
                    <path className="svc-part-tilt" d="M18 10V18H25" />
                </svg>
            );

        /* ==================== DOKUMEN & AKADEMIK (9) ==================== */
        case 'cv': // CV ATS
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="7" y="5" width="22" height="26" rx="3" />
                    <circle cx="14.5" cy="13" r="2.5" />
                    <path d="M10.5 19C10.5 17 18.5 17 18.5 19M11 23.5H25M11 27.5H21" />
                    <path className="svc-part-pop" d="M21.5 12L23.5 14L27 10" strokeWidth="2.1" />
                </svg>
            );
        case 'bilingualCv': // CV ATS Bilingual (ID & EN)
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-left" x="5" y="7" width="16" height="22" rx="2.5" />
                    <rect className="svc-part-right" x="15" y="7" width="16" height="22" rx="2.5" />
                    <text x="11.5" y="20.5" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="800" fontSize="7.5">
                        ID
                    </text>
                    <text x="24.5" y="20.5" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="800" fontSize="7.5">
                        EN
                    </text>
                </svg>
            );
        case 'slides': // Presentasi Basic
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="5" y="7" width="26" height="17" rx="3" />
                    <path d="M18 24V30M12 30H24" />
                    <path className="svc-part-right" d="M10 13H22M10 17.5H26M10 21H17" />
                </svg>
            );
        case 'chartSlides': // Presentasi Custom (infografis & animasi)
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="5" y="7" width="26" height="17" rx="3" />
                    <path d="M18 24V30M12 30H24" />
                    <path className="svc-part-pop" d="M10 19.5L15 14.5L19.5 17.5L26 11.5" strokeWidth="2.1" />
                    <circle className="svc-sparkle" cx="26" cy="11.5" r="2" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'doc': // Makalah
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M9 5H21L27 11V31H9Z" />
                    <path d="M21 5V11H27" />
                    <path className="svc-part-right" d="M13 17H23M13 22H23M13 27H19" />
                </svg>
            );
        case 'magnifyCheck': // Cek Plagiasi
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <circle className="svc-part-pop" cx="16.5" cy="16.5" r="9.5" />
                    <path d="M23.5 23.5L30.5 30.5" strokeWidth="2.5" />
                    <path className="svc-part-lift" d="M12.5 16.5L15.5 19.5L21 13.5" strokeWidth="2.1" />
                </svg>
            );
        case 'briefcaseStar': // Paket Karier
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="5" y="12" width="26" height="18" rx="3.5" />
                    <path d="M13 12V9A2 2 0 0 1 15 7H21A2 2 0 0 1 23 9V12M5 19H31" />
                    <path className="svc-sparkle" d="M18 16L19 18.2L21.2 19L19 19.8L18 22L17 19.8L14.8 19L17 18.2Z" fill="currentColor" stroke="none" />
                </svg>
            );
        case 'slideDeck': // Presentasi 15 Slide
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <rect className="svc-part-lift" x="4" y="11" width="22" height="16" rx="3" />
                    <path className="svc-part-right" d="M9 7H29A3 3 0 0 1 32 10V23" />
                    <text x="15" y="22.5" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="800" fontSize="9.5">
                        15
                    </text>
                </svg>
            );
        case 'gradBundle': // Makalah Lengkap (Makalah + PPT + Plagiasi)
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <g className="svc-part-lift">
                        <polygon points="18,6 32,12.5 18,19 4,12.5" />
                        <path d="M10 15.5V22.5C10 25 13.6 27 18 27C22.4 27 26 25 26 22.5V15.5" />
                    </g>
                    <path className="svc-part-pop" d="M30 14V23" />
                    <circle className="svc-sparkle" cx="30" cy="24.5" r="1.8" fill="currentColor" stroke="none" />
                </svg>
            );

        /* ==================== KONSULTASI / FALLBACK ==================== */
        case 'chatSpark':
        default:
            return (
                <svg viewBox="0 0 36 36" className={className} {...s}>
                    <path className="svc-part-lift" d="M6 17A11 11 0 1 1 11.5 26.5L5.5 28.5L7.5 22.5A10.9 10.9 0 0 1 6 17Z" />
                    <path className="svc-sparkle" d="M18 11.5L19.4 15.2L23 16.5L19.4 17.8L18 21.5L16.6 17.8L13 16.5L16.6 15.2Z" fill="currentColor" stroke="none" />
                </svg>
            );
    }
}

/**
 * AnimatedServiceIcon — Ikon layanan interaktif (3D tilt mengikuti kursor,
 * dual orbit rings, partikel + ripple saat klik/tap) dengan ikon unik untuk
 * setiap paket layanan.
 */
export default function AnimatedServiceIcon({
    name = '',
    categoryId = 'video',
    badgeLabel = '',
    badges = [],
    priceTag = '',
    compact = false,
}) {
    const [burstKey, setBurstKey] = useState(0);
    const stageRef = useRef(null);
    const badgeRef = useRef(null);
    const glowRef = useRef(null);

    const style = CATEGORY_STYLES[categoryId] || CATEGORY_STYLES.video;
    const iconType = resolveServiceIconType(name, categoryId);

    const handleMouseMove = (e) => {
        const stage = stageRef.current;
        const badge = badgeRef.current;
        if (!stage || !badge) return;

        const rect = stage.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;

        const rotY = relX * 26;
        const rotX = -relY * 24;
        const shiftX = relX * 16;
        const shiftY = relY * 12;

        badge.style.transform = `perspective(420px) translate3d(${shiftX}px, ${shiftY - 4}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.12)`;

        if (glowRef.current) {
            glowRef.current.style.transform = `translate3d(${relX * 42}px, ${relY * 28}px, 0) scale(1.3)`;
        }
    };

    const handleMouseLeave = () => {
        if (badgeRef.current) {
            badgeRef.current.style.transform = 'perspective(420px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)';
        }
        if (glowRef.current) {
            glowRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
        }
    };

    const triggerBurst = () => {
        setBurstKey((k) => k + 1);
    };

    return (
        <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={triggerBurst}
            className={`svc-icon-stage relative flex w-full shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br ${style.bg} ${
                compact ? 'h-36 sm:h-40' : 'h-40 sm:h-44'
            }`}
        >
            <div className="hero-grid absolute inset-0 opacity-45" aria-hidden="true" />

            <div
                ref={glowRef}
                aria-hidden="true"
                className="svc-icon-glow pointer-events-none absolute h-48 w-48 rounded-full opacity-70"
                style={{
                    background: `radial-gradient(circle, ${style.glow} 0%, transparent 68%)`,
                }}
            />

            <div
                aria-hidden="true"
                className="svc-icon-ring-outer pointer-events-none absolute h-28 w-28 rounded-full border border-dashed border-champagne/30"
            >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-champagne/80" />
            </div>

            <div
                aria-hidden="true"
                className="svc-icon-ring-inner pointer-events-none absolute h-24 w-24 rounded-full border border-champagne/25"
            >
                <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-champagne-light" />
            </div>

            {burstKey > 0 && (
                <React.Fragment key={burstKey}>
                    <span
                        aria-hidden="true"
                        className="svc-icon-ripple pointer-events-none absolute h-20 w-20 rounded-full border-2 border-champagne/90"
                    />
                    <span
                        aria-hidden="true"
                        className="svc-icon-ripple-delayed pointer-events-none absolute h-20 w-20 rounded-full border border-champagne-light/70"
                    />
                    {BURST_ANGLES.map((angle) => (
                        <span
                            key={angle}
                            aria-hidden="true"
                            className="svc-particle"
                            style={{ '--angle': `${angle}deg` }}
                        />
                    ))}
                </React.Fragment>
            )}

            <div
                ref={badgeRef}
                className={`svc-icon-badge relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-champagne/40 bg-navy/95 ${style.accent} shadow-lg`}
            >
                <div
                    key={`glyph-${burstKey}`}
                    className={`svc-icon-glyph ${burstKey > 0 ? 'is-burst' : ''}`}
                >
                    <ServiceGlyph type={iconType} />
                </div>
            </div>

            {(badgeLabel || style.pill) && (
                <span className="absolute left-3.5 top-3.5 rounded-full border border-champagne/35 bg-navy/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-champagne">
                    {badgeLabel || style.pill}
                </span>
            )}

            {priceTag && (
                <span className="absolute right-3.5 top-3.5 rounded-full bg-champagne px-2.5 py-0.5 font-mono text-[10px] font-bold text-navy shadow-sm">
                    {priceTag}
                </span>
            )}

            <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between gap-1.5">
                <div className="flex flex-wrap gap-1">
                    {badges?.map((b, i) => (
                        <span
                            key={i}
                            className="rounded-full bg-champagne px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-navy"
                        >
                            {b}
                        </span>
                    ))}
                </div>
                <span className="svc-icon-hint ml-auto rounded-full bg-navy/85 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-champagne">
                    Klik untuk lihat →
                </span>
            </div>
        </div>
    );
}
