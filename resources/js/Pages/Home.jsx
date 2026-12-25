import React, { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import EmblemField from '../Components/EmblemField';
import ServiceCard from '../Components/ServiceCard';
import SkillsSection from '../Components/SkillsSection';
import LightBackdrop from '../Components/LightBackdrop';
import PortfolioDetailModal from '../Components/PortfolioDetailModal';
import {
    FALLBACK_IMAGE,
    HOME_SERVICE_THUMBNAILS,
    PORTFOLIO_ITEMS,
    optimizeImage,
} from '../data/siteContent';

/* ---------- count-up hook ---------- */
function useCountUp(target, duration = 900, start = true) {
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
    const n = useCountUp(value, 900, inView);
    return (
        <div className="text-center">
            <span className="font-display text-3xl font-extrabold text-champagne tabular-nums sm:text-4xl md:text-5xl">
                {n}{suffix}
            </span>
            <p className="mt-1.5 text-xs font-medium tracking-wide text-charcoal/70 sm:text-sm">
                {label}
            </p>
        </div>
    );
}

/* ---------- hero underline (SVG stroke draw) ---------- */
function UnderlineWord({ children }) {
    return (
        <span className="relative inline-block">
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
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="220"
                    strokeDashoffset="220"
                    style={{ animation: 'draw-line 0.9s ease 0.25s forwards' }}
                />
            </svg>
        </span>
    );
}

/* ---------- main page ---------- */
export default function Home({ categories = [], portfolios = [], equipments = [] }) {
    const serviceCategories = categories.filter((c) => !c.is_rental);
    const rentalCategories = categories.filter((c) => c.is_rental);
    const [selectedProject, setSelectedProject] = useState(null);

    // stats in-view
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
            { threshold: 0.25 }
        );
        obs.observe(node);
        return () => obs.disconnect();
    }, []);

    const portfolioCountFor = (catId) =>
        portfolios.filter((p) => p.category?.id === catId).length;

    const hasRental = rentalCategories.length > 0 || equipments.length > 0;
    const featuredPortfolios = PORTFOLIO_ITEMS.slice(0, 6);

    return (
        <Layout>
            {/* ===== Hero ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-20 sm:py-28 md:py-32">
                <div
                    className="animate-glow-breathe pointer-events-none absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(circle at 80% 15%, rgba(198,167,110,0.16), transparent 45%), radial-gradient(circle at 15% 85%, rgba(30,42,66,0.72), transparent 50%)',
                    }}
                />
                <div className="hero-grid absolute inset-0 opacity-30" />
                <EmblemField className="opacity-45" />

                <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="animate-hero-1 mb-4 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne/85 sm:text-sm">
                        Agensi Kreatif Digital
                    </p>
                    <h1 className="animate-hero-2 mb-5 font-display text-4xl font-extrabold tracking-tight text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
                        Wujudkan <UnderlineWord>Visi Kreatif</UnderlineWord> Anda
                    </h1>
                    <p className="animate-hero-3 mx-auto mb-9 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base md:text-lg">
                        Vezta Studio membantu brand, UMKM, dan mahasiswa melalui produksi video,
                        website, desain &amp; fotografi, dokumen akademik, serta penyewaan
                        peralatan profesional.
                    </p>
                    <div className="animate-hero-4 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                        <MagneticButton
                            href="/layanan/katalog"
                            className="w-full bg-champagne px-8 py-3.5 text-sm font-semibold text-navy shadow-lg shadow-champagne/25 hover:bg-champagne-light hover:shadow-xl hover:shadow-champagne/30 sm:w-auto sm:text-base"
                        >
                            <span>Pesan Sekarang</span>
                            <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                        </MagneticButton>
                        <MagneticButton
                            href="/portofolio"
                            className="w-full border-2 border-champagne/50 px-8 py-3.5 text-sm font-semibold text-ivory hover:border-champagne hover:bg-champagne/10 sm:w-auto sm:text-base"
                        >
                            <span>Lihat Portofolio</span>
                        </MagneticButton>
                    </div>

                    {/* subtle scroll cue */}
                    <div className="animate-scroll-bounce mt-12 hidden flex-col items-center gap-1.5 text-ivory/40 sm:flex">
                        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
                        <span className="h-8 w-px bg-gradient-to-b from-champagne/70 to-transparent" />
                    </div>
                </div>
            </section>

            {/* ===== Light sections ===== */}
            <div className="relative">
                <LightBackdrop />

                {/* Tentang + stats */}
                <section className="relative z-10 py-14 sm:py-20 md:py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <Reveal>
                            <div className="mx-auto max-w-3xl text-center">
                                <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                    Tentang Kami
                                </p>
                                <h2 className="mb-4 font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                    Solusi kreatif &amp; digital untuk kebutuhan Anda
                                </h2>
                                <p className="text-sm leading-relaxed text-charcoal/80 sm:text-base">
                                    Vezta Studio berfokus pada produksi konten digital yang cepat,
                                    rapi, dan ramah di kantong. Mulai dari video, website, desain
                                    grafis, dokumen akademik, hingga sewa peralatan audio-video.
                                </p>
                            </div>
                        </Reveal>

                        <div
                            ref={statsRef}
                            className="mt-10 grid grid-cols-3 gap-4 border-y border-charcoal/10 py-8 sm:mt-14 sm:gap-8 sm:py-10"
                        >
                            <StatNumber value={50} suffix="+" label="Proyek Selesai" inView={statsInView} />
                            <StatNumber value={30} suffix="+" label="Klien Puas" inView={statsInView} />
                            <StatNumber value={2} label="Tahun Pengalaman" inView={statsInView} />
                        </div>
                    </div>
                </section>

                {/* ===== Layanan Kami (uniform cards) ===== */}
                <section className="relative z-10 py-14 sm:py-20 md:py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <Reveal>
                            <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                        Layanan
                                    </p>
                                    <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                        Apa yang kami kerjakan
                                    </h2>
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
                                        Pilih kategori layanan Anda — cek harga lengkap dan pesan
                                        langsung via WhatsApp.
                                    </p>
                                    <Link
                                        href="/layanan/katalog"
                                        className="btn-pill shrink-0 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-2 text-xs font-semibold text-champagne-dark hover:bg-champagne hover:text-navy"
                                    >
                                        Lihat Katalog &amp; Harga →
                                    </Link>
                                </div>
                            </div>
                        </Reveal>

                        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2">
                            {serviceCategories.map((cat, i) => (
                                <ServiceCard
                                    key={cat.id}
                                    cat={cat}
                                    portfolioCount={portfolioCountFor(cat.id)}
                                    index={i}
                                />
                            ))}
                            {hasRental && (
                                <Reveal delay={serviceCategories.length * 60}>
                                    <Link
                                        href="/layanan/katalog?category=sewa"
                                        className="card-interactive group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm hover:border-champagne/60 hover:shadow-[0_18px_48px_-16px_rgba(198,167,110,0.38)]"
                                    >
                                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                                            <img
                                                src={optimizeImage(HOME_SERVICE_THUMBNAILS.sewa, 560, 72)}
                                                alt="Sewa Peralatan"
                                                loading="lazy"
                                                decoding="async"
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src = FALLBACK_IMAGE;
                                                }}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy/25 to-transparent" />
                                            <span className="absolute left-4 top-4 rounded-full border border-champagne/40 bg-navy/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne">
                                                Penyewaan
                                            </span>
                                        </div>
                                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                                            <div className="flex items-start justify-between gap-3">
                                                <h3 className="font-display text-lg font-bold text-navy sm:text-xl">
                                                    Sewa Peralatan
                                                </h3>
                                                {equipments.length > 0 && (
                                                    <span className="mt-0.5 shrink-0 rounded-full bg-ivory-dark px-3 py-1 font-mono text-xs font-semibold text-champagne-dark">
                                                        {equipments.length} item
                                                    </span>
                                                )}
                                            </div>
                                            <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-charcoal/80">
                                                Kamera, audio, lighting, dan aksesoris profesional —
                                                siap dipakai untuk event, syuting, atau produksi Anda.
                                            </p>
                                            <div className="mt-4 flex items-center justify-between pt-2">
                                                <span className="text-sm font-semibold text-champagne-dark transition-colors group-hover:text-champagne">
                                                    Lihat Katalog Sewa
                                                </span>
                                                <span className="text-lg text-champagne/60 transition-transform duration-300 group-hover:translate-x-1">
                                                    →
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </Reveal>
                            )}
                        </div>
                    </div>
                </section>

                {/* ===== Portofolio (uniform thumbnails + detail modal + original file link) ===== */}
                <section className="relative z-10 py-14 sm:py-20 md:py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <Reveal>
                            <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                        Portofolio
                                    </p>
                                    <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                        Karya pilihan
                                    </h2>
                                </div>
                                <Link
                                    href="/portofolio"
                                    className="text-sm font-semibold text-champagne-dark transition-colors hover:text-champagne"
                                >
                                    Lihat semua →
                                </Link>
                            </div>
                        </Reveal>

                        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredPortfolios.map((item, i) => (
                                <Reveal key={item.id} delay={i * 45}>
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
                                            <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-charcoal/70 sm:text-sm">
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

                {/* ===== Skills & Toolkit ===== */}
                <div className="relative z-10">
                    <SkillsSection />
                </div>
            </div>

            {/* ===== CTA ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-20 md:py-24">
                <div className="hero-grid absolute inset-0 opacity-25" />
                <EmblemField className="opacity-35" />
                <Reveal>
                    <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                        <h2 className="mb-4 font-display text-3xl font-bold text-ivory sm:text-4xl md:text-5xl">
                            Siap memulai proyek?
                        </h2>
                        <p className="mb-8 text-sm text-ivory/70 sm:text-base md:text-lg">
                            Hubungi kami sekarang dan wujudkan konten terbaik Anda.
                        </p>
                        <MagneticButton
                            href="/layanan/katalog"
                            className="bg-champagne px-8 py-3.5 text-sm font-semibold text-navy shadow-xl shadow-champagne/20 hover:bg-champagne-light sm:px-10 sm:py-4 sm:text-base"
                        >
                            Pesan Sekarang
                        </MagneticButton>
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
