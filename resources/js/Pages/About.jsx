import React from 'react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import EmblemField from '../Components/EmblemField';
import MagneticButton from '../Components/MagneticButton';
import { SITE_CONFIG, buildWaUrl } from '../data/siteContent';

const KEUNGGULAN = [
    {
        icon: '💰',
        title: 'Harga Ramah Mahasiswa',
        desc: 'Paket dan harga dirancang khusus untuk budget mahasiswa & UMKM. Ada diskon KTM 10%, referral, dan cicilan untuk project besar.',
    },
    {
        icon: '⏰',
        title: 'Pengerjaan Tepat Deadline',
        desc: 'Deadline tugas atau event tidak bisa diganggu gugat. Kami kerja sesuai jadwal — bahkan lebih cepat bila memungkinkan.',
    },
    {
        icon: '💬',
        title: 'Komunikatif & Revisi Mudah',
        desc: 'Semua koordinasi lewat WhatsApp. Revisi cepat dan praktis tanpa form formal atau meeting yang ribet.',
    },
    {
        icon: '🎓',
        title: 'Fokus di Setiap Bidang',
        desc: 'Setiap layanan ditangani dengan standar rapi dan terstruktur — mulai dari video, website, desain, sewa alat, hingga dokumen.',
    },
];

const LANGKAH = [
    {
        n: 1,
        title: 'Pilih Layanan di Katalog',
        desc: 'Tentukan kategori (video, website, desain, sewa alat, dokumen), lalu klik tombol pesan untuk langsung terhubung ke WhatsApp Admin.',
    },
    {
        n: 2,
        title: 'Diskusi Konsep / Jadwal Sewa',
        desc: 'Cocokkan brief, budget, dan timeline. Untuk sewa alat, tentukan tanggal ambil-kembali dan lokasi.',
    },
    {
        n: 3,
        title: 'Pengerjaan / Pengambilan Alat',
        desc: 'Kami mulai eksekusi — editing, koding, desain, atau persiapan kit sewa sesuai jadwal yang disepakati.',
    },
    {
        n: 4,
        title: 'Revisi & Selesai',
        desc: 'Terima hasil, minta revisi bila perlu, dan kembalikan alat sesuai jadwal. Selesai — siap posting atau presentasi.',
    },
];

export default function About() {
    const waMainUrl = buildWaUrl(
        'Halo Vezta Studio! Saya mau konsultasi kebutuhan project / tugas / sewa alat saya.'
    );

    return (
        <Layout>
            {/* ===== Blok 1: Hero About ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-24 md:py-28">
                <div className="hero-grid absolute inset-0 opacity-25" />
                <EmblemField className="opacity-35" />

                <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="animate-hero-1 mb-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Tentang Kami
                    </p>
                    <h1 className="animate-hero-2 mb-5 font-display text-3xl font-extrabold tracking-tight text-ivory sm:text-5xl lg:text-6xl">
                        Satu Tempat untuk Semua Kebutuhan Kreatif, Digital &amp; Akademik
                    </h1>
                    <p className="animate-hero-3 text-sm leading-relaxed text-ivory/75 sm:text-base md:text-lg">
                        Vezta Studio hadir membantu mahasiswa, kreator muda, dan UMKM lewat 5
                        layanan terpadu — video &amp; film, website &amp; aplikasi, desain &amp;
                        foto, sewa peralatan, sampai bantuan dokumen &amp; akademik.
                    </p>
                </div>
            </section>

            {/* ===== Blok 2: Keunggulan ===== */}
            <section className="bg-ivory py-14 sm:py-20 md:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal>
                        <div className="mb-10 text-center md:mb-12">
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                Kenapa Vezta Studio
                            </p>
                            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                Dibuat untuk Kebutuhan Nyata
                            </h2>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {KEUNGGULAN.map((item, i) => (
                            <Reveal key={i} delay={i * 50}>
                                <div className="card-interactive flex h-full flex-col rounded-2xl border border-charcoal/15 bg-ivory p-6 shadow-sm hover:border-champagne/50 hover:shadow-md">
                                    <div className="mb-4 text-3xl">{item.icon}</div>
                                    <h3 className="mb-2 font-display text-lg font-bold text-navy">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-charcoal/75">
                                        {item.desc}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== Blok 3: Alur Kerja ===== */}
            <section className="border-t border-charcoal/10 bg-ivory-dark/30 py-14 sm:py-20 md:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal>
                        <div className="mb-10 text-center md:mb-12">
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                Cara Pesan
                            </p>
                            <h2 className="mb-3 font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                Alur Kerja 4 Langkah
                            </h2>
                            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-charcoal/65">
                                Berlaku untuk semua layanan — jasa, produksi, maupun sewa alat.
                                Prosesnya singkat dan mudah dipantau via WhatsApp.
                            </p>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {LANGKAH.map((step, i) => (
                            <Reveal key={step.n} delay={i * 50}>
                                <div className="card-interactive flex h-full flex-col items-start gap-3 rounded-2xl border border-charcoal/15 bg-ivory p-6 shadow-sm hover:border-champagne/50 hover:shadow-md">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne font-display text-lg font-bold text-navy">
                                        {step.n}
                                    </div>
                                    <h3 className="font-display text-lg font-semibold text-navy">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-charcoal/75">
                                        {step.desc}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== Blok 4: Kontak & Sosial ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-20 md:py-24">
                <div className="hero-grid absolute inset-0 opacity-20" />
                <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <Reveal>
                        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
                            Hubungi Kami
                        </p>
                        <h2 className="mb-6 font-display text-2xl font-bold text-ivory sm:text-3xl md:text-4xl">
                            Siap Mulai Project?
                        </h2>

                        <div className="flex flex-col items-center gap-6">
                            <MagneticButton
                                href={waMainUrl}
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
                                    <span>WhatsApp Admin ({SITE_CONFIG.waNumber})</span>
                                </span>
                            </MagneticButton>

                            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-ivory/75">
                                <a
                                    href={SITE_CONFIG.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-champagne"
                                >
                                    Instagram: {SITE_CONFIG.instagram}
                                </a>
                                <a
                                    href={SITE_CONFIG.tiktokUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-champagne"
                                >
                                    TikTok: {SITE_CONFIG.tiktok}
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </Layout>
    );
}
