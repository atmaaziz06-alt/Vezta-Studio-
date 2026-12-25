import React from 'react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import EmblemField from '../Components/EmblemField';
import MagneticButton from '../Components/MagneticButton';
import { SITE_CONFIG, buildWaUrl } from '../data/siteContent';

const KEUNGGULAN = [
    {
        icon: '💰',
        title: 'Harga Jelas & Ramah Kantong',
        desc: 'Semua estimasi harga terbuka di website. Mahasiswa dapat diskon 10% (cukup tunjukkan KTM) dan proyek besar bisa dicicil 2x.',
    },
    {
        icon: '⏰',
        title: 'Selesai Tepat Waktu',
        desc: 'Punya deadline tugas, presentasi, atau acara? Kami bantu kerjakan sesuai jadwal yang disepakati.',
    },
    {
        icon: '💬',
        title: 'Komunikasi Santai via WhatsApp',
        desc: 'Tidak perlu isi formulir ribet. Cukup chat WhatsApp dengan bahasa sehari-hari, admin kami siap membantu.',
    },
    {
        icon: '✨',
        title: 'Bisa Revisi Sampai Cocok',
        desc: 'Kalau hasil pertama masih ada yang kurang pas, Anda bisa kirim catatan perbaikan agar hasil akhirnya sesuai harapan.',
    },
];

const LANGKAH = [
    {
        n: 1,
        title: 'Buka Daftar Harga',
        desc: 'Klik menu "Layanan & Harga", lalu pilih kategori yang Anda butuhkan (video, website, desain, sewa alat, atau dokumen).',
    },
    {
        n: 2,
        title: 'Chat Admin di WhatsApp',
        desc: 'Klik kartu paket lalu tekan tombol WhatsApp. Tanya-tanya dulu 100% gratis, belum harus langsung bayar.',
    },
    {
        n: 3,
        title: 'Kirim Bahan & Sepakati Jadwal',
        desc: 'Kirim bahan (video, foto, teks, atau tanggal sewa alat) dan sepakati waktu pengerjaan bersama admin.',
    },
    {
        n: 4,
        title: 'Terima Hasil & Revisi',
        desc: 'Kami kirim hasilnya lewat WhatsApp / link unduh. Kalau ada revisi tinggal sampaikan — beres & siap dipakai!',
    },
];

export default function About() {
    const waMainUrl = buildWaUrl(
        'Halo Admin Vezta Studio! Saya mau tanya-tanya cara pesan layanan di website.'
    );

    return (
        <Layout>
            {/* ===== Blok 1: Hero ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-22 md:py-24">
                <div className="hero-grid absolute inset-0 opacity-25" />
                <EmblemField className="opacity-35" />

                <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="animate-hero-1 mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne/85">
                        Tentang &amp; Panduan Pemesanan
                    </p>
                    <h1 className="animate-hero-2 mb-5 font-display text-3xl font-extrabold tracking-tight text-ivory sm:text-5xl">
                        Cara Pesan Mudah, Tanpa Ribet untuk Siapa Saja
                    </h1>
                    <p className="animate-hero-3 text-sm leading-relaxed text-ivory/75 sm:text-base md:text-lg">
                        Vezta Studio membantu mahasiswa, pelaku UMKM, dan masyarakat umum lewat
                        5 layanan praktis: edit video, pembuatan website, desain &amp; foto,
                        sewa peralatan konten, serta dokumen akademik.
                    </p>
                </div>
            </section>

            {/* ===== Blok 2: Panduan Cara Pesan 4 Langkah ===== */}
            <section className="bg-ivory py-14 sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal>
                        <div className="mb-10 text-center md:mb-12">
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne-dark">
                                Panduan Langkah Demi Langkah
                            </p>
                            <h2 className="mb-3 font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                Alur Pesan 4 Langkah Sederhana
                            </h2>
                            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-charcoal/70">
                                Berlaku untuk semua layanan — edit video, buat website, desain,
                                dokumen, maupun sewa alat.
                            </p>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {LANGKAH.map((step, i) => (
                            <Reveal key={step.n} delay={i * 40}>
                                <div className="card-interactive flex h-full flex-col items-start gap-3 rounded-2xl border border-charcoal/15 bg-ivory p-6 shadow-sm hover:border-champagne/50 hover:shadow-md">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-champagne">
                                        {step.n}
                                    </div>
                                    <h3 className="font-display text-lg font-bold text-navy">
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

            {/* ===== Blok 3: Keunggulan ===== */}
            <section className="border-t border-charcoal/10 bg-ivory-dark/30 py-14 sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Reveal>
                        <div className="mb-10 text-center md:mb-12">
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne-dark">
                                Kenapa Pilih Vezta Studio
                            </p>
                            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                Nyaman Dipakai, Jelas Harganya
                            </h2>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {KEUNGGULAN.map((item, i) => (
                            <Reveal key={i} delay={i * 40}>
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

            {/* ===== Blok 4: Kontak & Sosial ===== */}
            <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-20">
                <div className="hero-grid absolute inset-0 opacity-20" />
                <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <Reveal>
                        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne/85">
                            Siap Dibantu Sekarang
                        </p>
                        <h2 className="mb-4 font-display text-2xl font-bold text-ivory sm:text-3xl md:text-4xl">
                            Ada yang Mau Ditanyakan? Langsung Chat Admin!
                        </h2>
                        <p className="mb-8 text-sm text-ivory/70 sm:text-base">
                            Konsultasi 100% gratis. Anda juga bisa lihat daftar harga dulu sebelum
                            menghubungi kami.
                        </p>

                        <div className="flex flex-col items-center gap-6">
                            <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                                <MagneticButton
                                    href={waMainUrl}
                                    target="_blank"
                                    className="w-full bg-champagne px-8 py-3.5 text-sm font-semibold text-navy shadow-xl shadow-champagne/20 hover:bg-champagne-light sm:w-auto sm:text-base"
                                >
                                    <span>Chat Admin WA ({SITE_CONFIG.waNumber})</span>
                                </MagneticButton>
                                <MagneticButton
                                    href="/layanan/katalog"
                                    className="w-full border border-champagne/50 px-7 py-3.5 text-sm font-semibold text-ivory hover:bg-champagne/10 sm:w-auto sm:text-base"
                                >
                                    <span>Lihat Daftar Harga</span>
                                </MagneticButton>
                            </div>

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
