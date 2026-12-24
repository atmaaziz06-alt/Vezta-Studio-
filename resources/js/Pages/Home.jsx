import React, { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import EmblemField from '../Components/EmblemField';
import ServiceCard from '../Components/ServiceCard';
import SkillsSection from '../Components/SkillsSection';
import LightBackdrop from '../Components/LightBackdrop';

/* ---------- count-up hook ---------- */
function useCountUp(target, duration = 1500, start = true) {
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
    const n = useCountUp(value, 1500, inView);
    return (
        <div className="text-center">
            <span className="font-display text-5xl font-extrabold text-champagne tabular-nums">
                {n}{suffix}
            </span>
            <p className="mt-2 text-sm font-medium tracking-wide text-charcoal/70">{label}</p>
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
                    style={{ animation: 'draw-line 1.2s ease 0.5s forwards' }}
                />
            </svg>
        </span>
    );
}

/* ---------- main page ---------- */
export default function Home({ categories, portfolios, equipments, testimonials }) {
    const serviceCategories = categories.filter((c) => !c.is_rental);
    const rentalCategories = categories.filter((c) => c.is_rental);

    // parallax
    const heroRef = useRef(null);
    const [offset, setOffset] = useState(0);
    useEffect(() => {
        const onScroll = () => setOffset(window.scrollY);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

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
            { threshold: 0.4 }
        );
        obs.observe(node);
        return () => obs.disconnect();
    }, []);

    const portfolioCountFor = (catId) =>
        portfolios.filter((p) => p.category?.id === catId).length;

    const hasRental = rentalCategories.length > 0 || equipments.length > 0;

    return (
        <Layout>
            {/* ===== Hero ===== */}
            <section
                ref={heroRef}
                className="relative overflow-hidden bg-navy-dark py-28 md:py-36"
            >
                {/* animated blobs */}
                <div className="animate-float-blob pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-champagne/10 blur-3xl" />
                <div className="animate-float-blob-slow pointer-events-none absolute bottom-[-10%] left-[-8%] h-[420px] w-[420px] rounded-full bg-navy-light/80 blur-3xl" />
                <div className="animate-float-blob pointer-events-none absolute left-1/2 top-1/3 h-[300px] w-[300px] rounded-full bg-champagne/5 blur-3xl [animation-delay:-6s]" />
                <div className="hero-grid absolute inset-0 opacity-40" />
                <EmblemField className="opacity-60" />

                <div
                    className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center"
                    style={{ transform: `translateY(${offset * 0.18}px)` }}
                >
                    <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80 md:text-sm">
                        Agensi Kreatif Digital
                    </p>
                    <h1 className="mb-6 font-display text-5xl font-extrabold tracking-tight text-ivory md:text-6xl lg:text-7xl">
                        Wujudkan <UnderlineWord>Visi Kreatif</UnderlineWord> Anda
                    </h1>
                    <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-ivory/70 md:text-lg">
                        Vezta Studio membantu brand dan pelaku usaha melalui video, website,
                        fotografi, serta penyewaan peralatan profesional.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <MagneticButton
                            href="/layanan/katalog"
                            className="bg-champagne px-8 py-3.5 text-base font-semibold text-navy shadow-lg shadow-champagne/20 hover:bg-champagne-light"
                        >
                            Pesan Sekarang
                        </MagneticButton>
                        <MagneticButton
                            href="/layanan"
                            className="border-2 border-champagne/50 px-8 py-3.5 text-base font-semibold text-ivory hover:bg-champagne/10"
                        >
                            Lihat Layanan
                        </MagneticButton>
                    </div>

                    {/* scroll hint */}
                    <div className="mt-16 flex flex-col items-center gap-2 text-ivory/40">
                        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
                        <span className="h-10 w-px bg-gradient-to-b from-champagne/60 to-transparent" />
                    </div>
                </div>
            </section>

            {/* ===== Light sections (global continuous backdrop) ===== */}
            <div className="relative">
                <LightBackdrop />

                {/* Tentang + stats */}
                <section className="py-20 md:py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal>
                        <div className="mx-auto max-w-3xl text-center">
                            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                Tentang Kami
                            </p>
                            <h2 className="mb-5 font-display text-3xl font-bold text-navy md:text-4xl">
                                Tim kreatif di balik konten Anda
                            </h2>
                            <p className="text-base leading-relaxed text-charcoal/80">
                                Vezta Studio adalah tim kreatif yang berfokus pada produksi konten
                                digital. Kami melayani mulai dari produksi video, pembangunan website,
                                fotografi, hingga penyewaan peralatan audio-video untuk event. Setiap
                                brand memiliki cerita yang layak diabadikan dengan kualitas terbaik.
                            </p>
                        </div>
                    </Reveal>

                    <div ref={statsRef} className="mt-14 grid grid-cols-3 gap-8 border-y border-charcoal/10 py-10">
                        <StatNumber value={50} suffix="+" label="Proyek Selesai" inView={statsInView} />
                        <StatNumber value={30} suffix="+" label="Klien Puas" inView={statsInView} />
                        <StatNumber value={2} label="Tahun Pengalaman" inView={statsInView} />
                    </div>
                </div>
            </section>

            {/* ===== Layanan Kami (visual cards) ===== */}
            <section className="py-20 md:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal>
                        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                            <div>
                                <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                    Layanan
                                </p>
                                <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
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
                                    className="shrink-0 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-2 text-xs font-semibold text-champagne-dark transition-all hover:bg-champagne hover:text-navy"
                                >
                                    Lihat Katalog & Harga →
                                </Link>
                            </div>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
                        {serviceCategories.map((cat, i) => (
                            <ServiceCard
                                key={cat.id}
                                cat={cat}
                                portfolioCount={portfolioCountFor(cat.id)}
                                index={i}
                            />
                        ))}
                        {hasRental && (
                            <Reveal delay={serviceCategories.length * 90}>
                                <Link
                                    href="/layanan/katalog?category=sewa"
                                    className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_60px_-15px_rgba(198,167,110,0.35)] will-change-transform"
                                    data-cursor="hover"
                                >
                                    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-charcoal to-navy-dark">
                                        <div className="absolute inset-0 hero-grid opacity-60" />
                                        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-champagne/15 blur-3xl" />
                                        <div className="relative text-champagne transition-transform duration-500 group-hover:scale-110">
                                            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M12 3v11" />
                                                <circle cx="12" cy="12" r="3" />
                                                <path d="M15 9a3 3 0 0 1-6 0" />
                                                <path d="M8 12v3a4 4 0 0 0 8 0v-3" />
                                                <path d="M12 19v3" />
                                            </svg>
                                        </div>
                                        <span className="absolute left-5 top-5 rounded-full border border-champagne/40 bg-navy/50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne">
                                            Penyewaan
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col p-6">
                                        <div className="flex items-start justify-between gap-4">
                                            <h3 className="font-display text-xl font-bold text-navy">
                                                Sewa Peralatan
                                            </h3>
                                            <span className="mt-1 shrink-0 rounded-full bg-ivory-dark px-3 py-1 font-mono text-xs font-semibold text-champagne-dark">
                                                {equipments.length} item
                                            </span>
                                        </div>
                                        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/80">
                                            Kamera, audio, lighting, dan aksesoris profesional —
                                            siap dipakai untuk event, syuting, atau produksi Anda.
                                        </p>
                                        <div className="mt-4 flex items-center justify-between">
                                            <span className="text-sm font-semibold text-champagne-dark transition-colors group-hover:text-champagne">
                                                Lihat Katalog Sewa
                                            </span>
                                            <span className="text-xl text-champagne/50 transition-transform duration-300 group-hover:translate-x-1">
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

            {/* ===== Portofolio ===== */}
            {portfolios.length > 0 && (
                <section className="py-20 md:py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <Reveal>
                            <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                        Portofolio
                                    </p>
                                    <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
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

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {portfolios.slice(0, 6).map((item, i) => (
                                <Reveal key={item.id} delay={i * 80}>
                                    <div className="group overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm transition-all duration-300 hover:border-champagne/50 hover:shadow-md">
                                        <div className="relative overflow-hidden bg-navy">
                                            <div className="flex aspect-video items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110">
                                                <span className="font-display text-6xl text-champagne/70">
                                                    {item.title.charAt(0)}
                                                </span>
                                            </div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                        </div>
                                        <div className="p-5">
                                            <h3 className="font-display text-base font-semibold text-navy">
                                                {item.title}
                                            </h3>
                                            {item.category && (
                                                <p className="mt-1 text-sm text-champagne-dark">
                                                    {item.category.name}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

                {/* ===== Skills & Toolkit ===== */}
                <SkillsSection />
            </div>

            {/* ===== CTA ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-24">
                <div className="animate-float-blob pointer-events-none absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-champagne/15 blur-3xl" />
                <div className="animate-float-blob-slow pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-navy/90 blur-3xl" />
                <div className="hero-grid absolute inset-0 opacity-30" />
                <EmblemField className="opacity-40" />
                <Reveal>
                    <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="mb-4 font-display text-4xl font-bold text-ivory md:text-5xl">
                            Siap memulai proyek?
                        </h2>
                        <p className="mb-10 text-lg text-ivory/60">
                            Hubungi kami sekarang dan wujudkan konten terbaik Anda.
                        </p>
                        <MagneticButton
                            href="/layanan/katalog"
                            className="bg-champagne px-10 py-4 text-lg font-semibold text-navy shadow-xl shadow-champagne/20 hover:bg-champagne-light"
                        >
                            Pesan Sekarang
                        </MagneticButton>
                    </div>
                </Reveal>
            </section>
        </Layout>
    );
}
