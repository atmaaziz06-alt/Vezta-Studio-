import React, { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import EmblemField from '../Components/EmblemField';
import ServiceCard from '../Components/ServiceCard';
import AnimatedServiceIcon from '../Components/AnimatedServiceIcon';
import SkillsSection from '../Components/SkillsSection';
import LightBackdrop from '../Components/LightBackdrop';
import PortfolioDetailModal from '../Components/PortfolioDetailModal';
import {
    FALLBACK_IMAGE,
    HOME_SERVICE_LIST,
    PORTFOLIO_ITEMS,
    SITE_CONFIG,
    buildWaUrl,
    optimizeImage,
} from '../data/siteContent';

const QUICK_CHIPS = [
    { id: 'video', icon: '🎬', label: 'Edit Video' },
    { id: 'website', icon: '💻', label: 'Buat Website' },
    { id: 'desain', icon: '🎨', label: 'Desain & Foto' },
    { id: 'sewa', icon: '📷', label: 'Sewa Alat' },
    { id: 'dokumen', icon: '📄', label: 'CV & Dokumen' },
];

const MARQUEE_ITEMS = [
    'Edit Video Reels & TikTok',
    'Buat Website & Toko Online',
    'Desain Logo & Poster',
    'Sewa Mic, Lighting & Tripod',
    'CV ATS & Presentasi',
    'Diskon Mahasiswa 10%',
    'Konsultasi Gratis via WA',
];

const SIMPLE_STEPS = [
    {
        step: '1',
        icon: '🎯',
        title: 'Pilih Layanan',
        desc: 'Lihat daftar layanan & harga yang jelas di awal. Klik paket untuk cek isi lengkapnya.',
    },
    {
        step: '2',
        icon: '💬',
        title: 'Chat Admin di WhatsApp',
        desc: 'Ceritakan kebutuhan atau kirim bahan Anda. Tanya-tanya dulu 100% gratis, belum perlu bayar.',
    },
    {
        step: '3',
        icon: '🚀',
        title: 'Terima Hasil Beres',
        desc: 'Kami kerjakan tepat waktu. Kalau ada yang kurang pas, tinggal minta revisi sampai cocok.',
    },
];

function useCountUp(target, duration = 700, start = true) {
    const [value, setValue] = useState(0);
    const started = useRef(false);
    useEffect(() => {
        if (!start || started.current) return;
        started.current = true;
        let raf;
        const t0 = performance.now();
        const step = (now) => {
            const p = Math.min((now - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [target, duration, start]);
    return value;
}

function StatNumber({ value, suffix = '', label, inView }) {
    const n = useCountUp(value, 700, inView);
    return (
        <div className="card-interactive rounded-2xl border border-charcoal/10 bg-ivory/90 px-3 py-5 text-center shadow-sm hover:border-champagne/50 sm:px-6 sm:py-6">
            <span className="font-display text-3xl font-extrabold text-champagne tabular-nums sm:text-4xl md:text-5xl">
                {n}{suffix}
            </span>
            <p className="mt-1.5 text-xs font-medium tracking-wide text-charcoal/75 sm:text-sm">
                {label}
            </p>
        </div>
    );
}

function UnderlineWord({ children }) {
    return (
        <span className="relative inline-block text-champagne-light">
            {children}
            <svg
                className="absolute -bottom-2 left-0 w-full"
                height="14"
                viewBox="0 0 200 14"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    d="M4 10 C 60 2, 140 2, 196 8"
                    fill="none"
                    stroke="#C6A76E"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray="220"
                    strokeDashoffset="220"
                    style={{ animation: 'draw-line 0.8s ease 0.2s forwards' }}
                />
            </svg>
        </span>
    );
}

export default function Home() {
    const [selectedProject, setSelectedProject] = useState(null);
    const heroRef = useRef(null);
    const spotlightRef = useRef(null);

    // Zero-rerender cursor spotlight inside Hero (desktop only)
    const handleHeroMove = (e) => {
        const hero = heroRef.current;
        const spot = spotlightRef.current;
        if (!hero || !spot) return;
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spot.style.opacity = '1';
        spot.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgba(198, 167, 110, 0.16), transparent 65%)`;
    };

    const handleHeroLeave = () => {
        if (spotlightRef.current) {
            spotlightRef.current.style.opacity = '0';
        }
    };

    const statsRef = useRef(null);
    const [statsInView, setStatsInView] = useState(false);
    useEffect(() => {
        const node = statsRef.current;
        if (!node) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStatsInView(true);
                    obs.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        obs.observe(node);
        return () => obs.disconnect();
    }, []);

    const featuredPortfolios = PORTFOLIO_ITEMS.slice(0, 6);
    const waConsultUrl = buildWaUrl(
        'Halo Admin Vezta Studio! Saya ingin tanya-tanya dulu mengenai layanan yang cocok untuk kebutuhan saya.'
    );

    return (
        <Layout>
            {/* ===== 1. Hero Interaktif ===== */}
            <section
                ref={heroRef}
                onMouseMove={handleHeroMove}
                onMouseLeave={handleHeroLeave}
                className="relative overflow-hidden bg-navy-dark py-16 sm:py-24 md:py-28"
            >
                {/* Static ambient gradient */}
                <div
                    className="animate-glow-breathe pointer-events-none absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(circle at 80% 15%, rgba(198,167,110,0.16), transparent 45%), radial-gradient(circle at 15% 85%, rgba(30,42,66,0.72), transparent 50%)',
                    }}
                />
                {/* Interactive cursor spotlight (desktop, zero React re-renders) */}
                <div
                    ref={spotlightRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 md:block"
                />
                <div className="hero-grid absolute inset-0 opacity-30" />
                <EmblemField className="opacity-50" />

                {/* Floating live badges (large desktop only, gentle float) */}
                <div
                    aria-hidden="true"
                    className="animate-badge-float-a pointer-events-none absolute left-8 top-24 hidden items-center gap-2.5 rounded-2xl border border-champagne/30 bg-navy/90 px-4 py-2.5 shadow-xl xl:flex"
                >
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    <div className="text-left">
                        <p className="text-[11px] font-bold text-ivory">Admin WA Online</p>
                        <p className="font-mono text-[10px] text-champagne">Konsultasi Gratis</p>
                    </div>
                </div>

                <div
                    aria-hidden="true"
                    className="animate-badge-float-b pointer-events-none absolute right-8 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-champagne/30 bg-navy/90 px-4 py-2.5 shadow-xl xl:flex"
                >
                    <span className="text-lg text-champagne">★</span>
                    <div className="text-left">
                        <p className="text-[11px] font-bold text-ivory">50+ Proyek Selesai</p>
                        <p className="font-mono text-[10px] text-champagne">Diskon KTM 10%</p>
                    </div>
                </div>

                <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="animate-hero-1 mb-4 inline-flex items-center gap-2 rounded-full border border-champagne/35 bg-champagne/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                        <span className="h-1.5 w-1.5 rounded-full bg-champagne animate-pulse-dot" />
                        <span>Jasa Video · Website · Desain · Sewa Alat · Dokumen</span>
                    </p>
                    <h1 className="animate-hero-2 mb-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-ivory sm:text-5xl md:text-6xl">
                        Butuh Jasa Kreatif &amp; Digital?{' '}
                        <UnderlineWord>Kami Bantu Sampai Beres</UnderlineWord>
                    </h1>
                    <p className="animate-hero-3 mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base md:text-lg">
                        Cukup pilih layanan yang Anda butuhkan, cek harga langsung di website,
                        lalu chat admin lewat WhatsApp. Mudah, transparan, dan ramah di kantong
                        untuk mahasiswa, UMKM, maupun umum.
                    </p>

                    <div className="animate-hero-4 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                        <MagneticButton
                            href="/layanan/katalog"
                            className="w-full bg-champagne px-8 py-3.5 text-sm font-semibold text-navy shadow-lg shadow-champagne/25 hover:bg-champagne-light sm:w-auto sm:text-base"
                        >
                            <span>Lihat Daftar Harga &amp; Layanan</span>
                            <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                        </MagneticButton>
                        <MagneticButton
                            href={waConsultUrl}
                            target="_blank"
                            className="w-full border-2 border-champagne/50 px-7 py-3.5 text-sm font-semibold text-ivory hover:border-champagne hover:bg-champagne/10 sm:w-auto sm:text-base"
                        >
                            <span>Tanya Admin Gratis (WA)</span>
                        </MagneticButton>
                    </div>

                    {/* Interactive Quick-Jump Service Chips */}
                    <div className="animate-hero-4 mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                        {QUICK_CHIPS.map((chip) => (
                            <Link
                                key={chip.id}
                                href={`/layanan/katalog?category=${chip.id}`}
                                prefetch
                                className="btn-pill inline-flex items-center gap-1.5 rounded-full border border-champagne/25 bg-navy/85 px-3.5 py-1.5 text-xs font-medium text-ivory/90 hover:border-champagne hover:bg-champagne hover:text-navy"
                            >
                                <span aria-hidden="true">{chip.icon}</span>
                                <span>{chip.label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Trust pills */}
                    <div className="animate-hero-4 mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-ivory/65 sm:text-sm">
                        <span>✓ Tanya-tanya Gratis</span>
                        <span>✓ Harga Jelas di Awal</span>
                        <span>✓ Bisa Revisi</span>
                        <span>✓ Diskon Mahasiswa 10%</span>
                    </div>
                </div>
            </section>

            {/* ===== Kinetic Marquee Ticker Strip ===== */}
            <div className="overflow-hidden border-y border-champagne/25 bg-navy py-3" aria-hidden="true">
                <div className="animate-marquee items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-champagne/90">
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
                        <span key={idx} className="inline-flex shrink-0 items-center gap-8">
                            <span>{text}</span>
                            <span className="text-champagne/40">✦</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* ===== 2. Cara Pesan 3 Langkah ===== */}
            <section className="border-b border-charcoal/10 bg-ivory py-12 sm:py-16">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal>
                        <div className="mb-8 text-center sm:mb-10">
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne-dark">
                                Baru Pertama Kali? Tenang, Caranya Gampang
                            </p>
                            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                                Cara Pesan Cukup 3 Langkah
                            </h2>
                        </div>
                    </Reveal>

                    <div className="relative grid grid-cols-1 items-stretch gap-5 md:grid-cols-3 md:gap-6">
                        {SIMPLE_STEPS.map((item, idx) => (
                            <Reveal key={item.step} delay={idx * 40}>
                                <div className="card-interactive group relative flex h-full flex-col rounded-2xl border border-charcoal/15 bg-ivory-dark/35 p-5 shadow-sm hover:border-champagne/70 hover:bg-ivory hover:shadow-md sm:p-6">
                                    <div className="mb-3 flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-champagne transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                                                {item.step}
                                            </span>
                                            <h3 className="font-display text-lg font-bold text-navy">
                                                {item.title}
                                            </h3>
                                        </div>
                                        <span className="text-xl transition-transform duration-300 group-hover:scale-125" aria-hidden="true">
                                            {item.icon}
                                        </span>
                                    </div>
                                    <p className="text-sm leading-relaxed text-charcoal/80">
                                        {item.desc}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== Light sections ===== */}
            <div className="relative">
                <LightBackdrop />

                {/* ===== 3. Pilih Layanan (Kartu Ikon Interaktif 3D Tilt & Particle Burst) ===== */}
                <section className="relative z-10 py-14 sm:py-20">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <Reveal>
                            <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne-dark">
                                        Langkah 1 · Pilih Kebutuhan Anda
                                    </p>
                                    <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                        Layanan yang Tersedia
                                    </h2>
                                    <p className="mt-2 max-w-xl text-sm text-charcoal/75">
                                        Arahkan kursor atau klik salah satu layanan di bawah ini
                                        untuk melihat pilihan paket &amp; harganya.
                                    </p>
                                </div>
                                <Link
                                    href="/layanan/katalog"
                                    prefetch
                                    className="btn-pill w-fit shrink-0 rounded-full border border-champagne/50 bg-champagne/15 px-5 py-2.5 text-xs font-semibold text-navy hover:bg-champagne"
                                >
                                    Buka Semua Daftar Harga →
                                </Link>
                            </div>
                        </Reveal>

                        {/* 6-card balanced grid */}
                        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {HOME_SERVICE_LIST.map((service, i) => (
                                <ServiceCard key={service.id} service={service} index={i} />
                            ))}

                            <Reveal delay={180}>
                                <a
                                    href={waConsultUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="card-interactive group flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 border-dashed border-champagne/60 bg-ivory shadow-sm hover:border-champagne hover:shadow-[0_18px_42px_-16px_rgba(198,167,110,0.4)]"
                                >
                                    <AnimatedServiceIcon
                                        name="Konsultasi & Custom"
                                        categoryId="video"
                                        badgeLabel="Gratis Konsultasi"
                                        priceTag="Tanya Dulu"
                                    />
                                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                                        <h3 className="font-display text-lg font-bold text-navy sm:text-xl">
                                            Bingung atau Butuh Lainnya?
                                        </h3>
                                        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/80">
                                            Belum yakin paket mana yang pas, atau punya permintaan
                                            khusus di luar daftar? Langsung chat admin kami saja!
                                        </p>
                                        <p className="mt-3 rounded-xl bg-champagne/15 px-3 py-2 text-xs text-navy">
                                            <span className="font-semibold">Admin WA:</span>{' '}
                                            {SITE_CONFIG.waNumber} (Respon Cepat)
                                        </p>
                                        <div className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-3.5">
                                            <span className="text-sm font-semibold text-champagne-dark transition-colors group-hover:text-navy">
                                                Chat Admin Sekarang
                                            </span>
                                            <span className="text-lg text-champagne-dark transition-transform duration-200 group-hover:translate-x-1.5">
                                                →
                                            </span>
                                        </div>
                                    </div>
                                </a>
                            </Reveal>
                        </div>

                        {/* Interactive Stats strip */}
                        <div
                            ref={statsRef}
                            className="mt-14 grid grid-cols-3 gap-3 sm:gap-6"
                        >
                            <StatNumber value={50} suffix="+" label="Proyek Selesai" inView={statsInView} />
                            <StatNumber value={30} suffix="+" label="Klien Puas" inView={statsInView} />
                            <StatNumber value={5} label="Bidang Layanan" inView={statsInView} />
                        </div>
                    </div>
                </section>

                {/* ===== 4. Contoh Hasil Karya (Portofolio) ===== */}
                <section className="relative z-10 py-14 sm:py-20">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <Reveal>
                            <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne-dark">
                                        Bukti Hasil Kerja
                                    </p>
                                    <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                        Contoh Hasil Karya Kami
                                    </h2>
                                    <p className="mt-2 max-w-xl text-sm text-charcoal/75">
                                        Klik foto atau <strong>Lihat Detail</strong> untuk info
                                        lengkap, atau klik <strong>File Asli</strong> untuk
                                        membuka langsung contoh hasilnya.
                                    </p>
                                </div>
                                <Link
                                    href="/portofolio"
                                    prefetch
                                    className="text-sm font-semibold text-champagne-dark transition-colors hover:text-navy"
                                >
                                    Lihat semua hasil karya →
                                </Link>
                            </div>
                        </Reveal>

                        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredPortfolios.map((item, i) => (
                                <Reveal key={item.id} delay={i * 35}>
                                    <article className="card-interactive group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm hover:border-champagne/60 hover:shadow-[0_16px_40px_-14px_rgba(198,167,110,0.35)]">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedProject(item)}
                                            className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-navy text-left"
                                        >
                                            <img
                                                src={optimizeImage(item.thumbnail, 520, 70)}
                                                alt={item.title}
                                                loading="lazy"
                                                decoding="async"
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src = FALLBACK_IMAGE;
                                                }}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
                                            <span className="absolute bottom-3 left-3 rounded-full bg-navy/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne">
                                                {item.category}
                                            </span>
                                        </button>

                                        <div className="flex flex-1 flex-col p-5">
                                            <h3 className="line-clamp-1 font-display text-base font-bold text-navy">
                                                {item.title}
                                            </h3>
                                            <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
                                                {item.description}
                                            </p>
                                            <div className="mt-4 flex items-center justify-between gap-2 border-t border-charcoal/10 pt-3">
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedProject(item)}
                                                    className="group/btn inline-flex items-center gap-1 text-xs font-semibold text-navy transition-colors hover:text-champagne-dark"
                                                >
                                                    <span>Lihat Detail</span>
                                                    <span className="transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true">→</span>
                                                </button>
                                                {item.originalFileUrl && (
                                                    <a
                                                        href={item.originalFileUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn-animated inline-flex items-center gap-1 rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-champagne hover:bg-navy-light"
                                                    >
                                                        <span>File Asli</span>
                                                        <span aria-hidden="true">↗</span>
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ===== 5. Software & Aplikasi (Logo Asli) ===== */}
                <div className="relative z-10">
                    <SkillsSection />
                </div>
            </div>

            {/* ===== 6. CTA Penutup Ramah Orang Awam ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-20">
                <div className="hero-grid absolute inset-0 opacity-25" />
                <EmblemField className="opacity-35" />
                <Reveal>
                    <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                        <h2 className="mb-3 font-display text-2xl font-bold text-ivory sm:text-4xl">
                            Masih Bingung Pilih Paket yang Mana?
                        </h2>
                        <p className="mb-8 text-sm leading-relaxed text-ivory/75 sm:text-base">
                            Tidak perlu bingung! Ceritakan saja apa yang ingin Anda buat lewat
                            WhatsApp. Admin kami akan bantu pilihkan paket terbaik sesuai
                            kebutuhan &amp; budget Anda — konsultasi gratis.
                        </p>
                        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                            <MagneticButton
                                href={waConsultUrl}
                                target="_blank"
                                className="w-full bg-champagne px-8 py-3.5 text-sm font-semibold text-navy shadow-xl shadow-champagne/20 hover:bg-champagne-light sm:w-auto sm:text-base"
                            >
                                <span>Chat Admin Gratis via WhatsApp</span>
                            </MagneticButton>
                            <MagneticButton
                                href="/layanan/katalog"
                                className="w-full border border-champagne/50 px-7 py-3.5 text-sm font-semibold text-ivory hover:bg-champagne/10 sm:w-auto sm:text-base"
                            >
                                <span>Lihat Daftar Harga</span>
                            </MagneticButton>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* Detail Modal */}
            <PortfolioDetailModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </Layout>
    );
}
