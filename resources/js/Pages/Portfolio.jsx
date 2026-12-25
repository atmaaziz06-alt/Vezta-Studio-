import React, { useState } from 'react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import EmblemField from '../Components/EmblemField';
import MagneticButton from '../Components/MagneticButton';
import PortfolioDetailModal from '../Components/PortfolioDetailModal';
import {
    FALLBACK_IMAGE,
    PORTFOLIO_FILTERS,
    PORTFOLIO_ITEMS,
    TESTIMONIALS,
    buildWaUrl,
    optimizeImage,
} from '../data/siteContent';

const waConsultUrl = buildWaUrl(
    'Halo Vezta Studio! Saya mau konsultasi kebutuhan proyek / tugas / sewa alat saya.'
);

function Star() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2l2.9 6.26 6.85.8-5.08 4.8 1.34 6.84L12 17.2l-6.02 3.5 1.34-6.84L2.25 9.06l6.85-.8L12 2z" />
        </svg>
    );
}

function Stat({ value, suffix = '', label }) {
    return (
        <div className="text-center">
            <p className="font-display text-3xl font-extrabold text-champagne sm:text-4xl md:text-5xl">
                {value}
                {suffix}
            </p>
            <p className="mt-1.5 text-xs font-medium tracking-wide text-charcoal/65 sm:text-sm">
                {label}
            </p>
        </div>
    );
}

export default function Portfolio() {
    const [activeFilter, setActiveFilter] = useState('Semua');
    const [selectedProject, setSelectedProject] = useState(null);

    const visible =
        activeFilter === 'Semua'
            ? PORTFOLIO_ITEMS
            : PORTFOLIO_ITEMS.filter((p) => p.category === activeFilter);

    return (
        <Layout>
            {/* ===== Hero ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-20 md:py-24">
                <div className="hero-grid absolute inset-0 opacity-25" />
                <EmblemField className="opacity-35" />

                <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="animate-hero-1 mb-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Portofolio
                    </p>
                    <h1 className="animate-hero-2 mb-4 font-display text-3xl font-extrabold tracking-tight text-ivory sm:text-5xl lg:text-6xl">
                        Karya untuk Mahasiswa &amp; Kreator
                    </h1>
                    <p className="animate-hero-3 mx-auto max-w-2xl text-sm leading-relaxed text-ivory/70 sm:text-base md:text-lg">
                        Dari editing video, website responsif, desain logo UMKM, hingga sewa
                        peralatan dan dokumen akademik. Klik kartu mana saja untuk melihat
                        detail lengkap atau akses langsung file aslinya.
                    </p>
                </div>
            </section>

            {/* ===== Social proof bar ===== */}
            <section className="border-y border-charcoal/10 bg-ivory py-8 sm:py-10 md:py-12">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-3 gap-3 sm:gap-8">
                        <Stat value="50" suffix="+" label="Proyek Selesai" />
                        <Stat value="40" suffix="+" label="Klien Puas" />
                        <Stat value="5" label="Layanan Terpadu" />
                    </div>
                </div>
            </section>

            {/* ===== Filter + Uniform Grid ===== */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal className="mb-8 flex flex-col items-start gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                Lihat Karya Kami
                            </p>
                            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                Project Pilihan
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {PORTFOLIO_FILTERS.map((f) => (
                                <button
                                    key={f}
                                    type="button"
                                    onClick={() => setActiveFilter(f)}
                                    className={`btn-pill rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                                        activeFilter === f
                                            ? 'border-champagne bg-champagne text-navy shadow-sm'
                                            : 'border-charcoal/25 bg-ivory text-charcoal/75 hover:border-champagne/60'
                                    }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </Reveal>

                    {visible.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-charcoal/30 bg-ivory p-12 text-center">
                            <p className="font-mono text-sm text-charcoal/60">
                                Belum ada project di kategori ini.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {visible.map((p, i) => (
                                <Reveal key={p.id} delay={i * 45}>
                                    <article className="card-interactive group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm hover:border-champagne/60 hover:shadow-[0_16px_42px_-14px_rgba(198,167,110,0.38)]">
                                        {/* Uniform aspect-[16/10] clickable thumbnail */}
                                        <button
                                            type="button"
                                            onClick={() => setSelectedProject(p)}
                                            className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-navy text-left"
                                            aria-label={`Lihat detail ${p.title}`}
                                        >
                                            <img
                                                src={optimizeImage(p.thumbnail, 520, 70)}
                                                alt={p.title}
                                                loading="lazy"
                                                decoding="async"
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src = FALLBACK_IMAGE;
                                                }}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy/15 to-transparent" />
                                            <span className="absolute bottom-3 left-3 rounded-full bg-navy/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne">
                                                {p.category}
                                            </span>
                                        </button>

                                        {/* Uniform body */}
                                        <div className="flex flex-1 flex-col p-5">
                                            <h3 className="mb-2 line-clamp-1 font-display text-base font-bold text-navy sm:text-lg">
                                                {p.title}
                                            </h3>
                                            <span className="mb-3 inline-block w-fit rounded-full border border-champagne/30 bg-champagne/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-champagne-dark">
                                                {p.badge}
                                            </span>
                                            <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-charcoal/75">
                                                {p.description}
                                            </p>

                                            {/* Uniform action bar: Detail + File Asli */}
                                            <div className="mt-auto flex items-center justify-between gap-2 border-t border-charcoal/10 pt-3.5">
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedProject(p)}
                                                    className="group/btn inline-flex items-center gap-1 text-xs font-semibold text-navy transition-colors hover:text-champagne-dark"
                                                >
                                                    <span>Lihat Detail</span>
                                                    <span className="transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true">→</span>
                                                </button>
                                                {p.originalFileUrl && (
                                                    <a
                                                        href={p.originalFileUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn-animated inline-flex items-center gap-1 rounded-full bg-navy px-3 py-1.5 text-[11px] font-semibold text-champagne hover:bg-navy-light"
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
                    )}
                </div>
            </section>

            {/* ===== Testimoni ===== */}
            <section className="bg-ivory py-12 sm:py-16 md:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal className="mb-10 text-center">
                        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                            Testimoni Klien
                        </p>
                        <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                            Kata Mereka
                        </h2>
                    </Reveal>
                    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
                        {TESTIMONIALS.map((t, i) => (
                            <Reveal key={i} delay={i * 60}>
                                <div className="card-interactive flex h-full flex-col rounded-2xl border border-charcoal/15 bg-ivory p-6 shadow-sm hover:border-champagne/50 hover:shadow-md">
                                    <div className="mb-3 flex items-center justify-between">
                                        <div className="flex gap-0.5 text-champagne">
                                            {Array.from({ length: t.rating }).map((_, s) => (
                                                <Star key={s} />
                                            ))}
                                        </div>
                                        <span className="font-mono text-[10px] uppercase tracking-wide text-charcoal/45">
                                            Verifikasi
                                        </span>
                                    </div>
                                    <p className="mb-4 flex-1 text-sm leading-relaxed text-charcoal/80">
                                        &ldquo;{t.quote}&rdquo;
                                    </p>
                                    <div>
                                        <p className="font-display text-sm font-semibold text-navy">{t.name}</p>
                                        <p className="text-xs text-charcoal/55">{t.role}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA banner ===== */}
            <section className="relative overflow-hidden bg-navy py-16 sm:py-20 md:py-24">
                <div className="hero-grid absolute inset-0 opacity-20" />
                <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <Reveal>
                        <h2 className="mb-4 font-display text-2xl font-bold text-ivory sm:text-3xl md:text-4xl">
                            Mau Konsultasi Proyek / Tugas / Sewa Alat?
                        </h2>
                        <p className="mb-8 text-sm leading-relaxed text-ivory/70 sm:text-base">
                            Ceritakan kebutuhanmu ke tim Vezta Studio — mulai dari video,
                            website, desain UMKM, sampai sewa alat. Kami bantu carikan solusi
                            yang paling pas buat kamu.
                        </p>
                        <MagneticButton
                            href={waConsultUrl}
                            target="_blank"
                            className="bg-champagne px-8 py-3.5 text-sm font-semibold text-navy shadow-xl shadow-champagne/20 hover:bg-champagne-light sm:px-10 sm:py-4 sm:text-base"
                        >
                            <span className="flex items-center justify-center gap-2">
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="shrink-0"
                                >
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                </svg>
                                <span>Konsultasi via WhatsApp</span>
                            </span>
                        </MagneticButton>
                    </Reveal>
                </div>
            </section>

            {/* Detail Modal */}
            <PortfolioDetailModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </Layout>
    );
}
