import React, { useState } from 'react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import EmblemField from '../Components/EmblemField';
import MagneticButton from '../Components/MagneticButton';

const WA_NUMBER = '6289620073008';
const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  'Halo Vezta Studio! Saya mau konsultasi kebutuhan proyek / tugas / sewa alat saya.'
)}`;

const FILTERS = [
  'Semua',
  'Video & Film',
  'Website & Aplikasi',
  'Desain & Foto',
  'Sewa Peralatan',
  'Dokumen & Akademik',
];

/* Dummy project data — 1 per kategori, mudah diganti dengan data asli */
const PROJECTS = [
  {
    id: 1,
    title: 'Reels Promo Kuliner UMKM',
    category: 'Video & Film',
    icon: '🎬',
    badge: 'Paket Video Plus • 2 Hari Pengerjaan',
    description:
      'Editing 3 Reels short-form untuk brand kuliner lokal. Transisi cepat, subtitle auto, dan hook di 3 detik pertama. View rata-rata naik 4x lipat dari biasanya.',
  },
  {
    id: 2,
    title: 'Landing Page Startup Mahasiswa',
    category: 'Website & Aplikasi',
    icon: '💻',
    badge: 'Paket Website Starter • 5 Hari Pengerjaan',
    description:
      'Landing page responsif untuk startup kampus — hero section, fitur, pricing, dan form kontak. Deploy ke Vercel, SEO dasar sudah terpasang.',
  },
  {
    id: 3,
    title: 'Logo & Identity UMKM Batik',
    category: 'Desain & Foto',
    icon: '🎨',
    badge: 'Paket Desain + 2 Revisi • 3 Hari Pengerjaan',
    description:
      'Desain logo, business card, dan mockup packaging untuk UMKM batik. Konsep modern-minimal dengan sentuhan motif tradisional.',
  },
  {
    id: 4,
    title: 'Sewa Kamera + Gimbal untuk Vlog',
    category: 'Sewa Peralatan',
    icon: '📷',
    badge: 'Sewa 2 Hari • Setup & Tutorial Gratis',
    description:
      'Paket sewa kamera DSLR + stabilizer gimbal + lensa zoom untuk project vlog perjalanan. Termasuk tutorial pemakaian dan support via WhatsApp selama sewa.',
  },
  {
    id: 5,
    title: 'Penulisan Laporan Tugas Akhir',
    category: 'Dokumen & Akademik',
    icon: '📄',
    badge: 'Paket Akademik • Sesuai Deadline',
    description:
      'Bimbingan penulisan laporan TA — struktur, sitasi, dan format sesuai pedoman kampus. Review 2x dengan dosen pembimbing sebagai masukan.',
  },
  {
    id: 6,
    title: 'Video Profil Institut',
    category: 'Video & Film',
    icon: '🎬',
    badge: 'Paket Video Premium • 7 Hari Pengerjaan',
    description:
      'Video profil 3 menit untuk institut — narasi, b-roll, motion graphics, dan grading warna cinematic. Dipakai untuk rekrutmen dan branding kampus.',
  },
  {
    id: 7,
    title: 'Aplikasi Absensi Sekolah',
    category: 'Website & Aplikasi',
    icon: '💻',
    badge: 'Paket Aplikasi + Dashboard • 14 Hari Pengerjaan',
    description:
      'Web app absensi berbasis QR code dengan dashboard real-time untuk guru dan wali murid. Login role-based, export laporan ke PDF.',
  },
  {
    id: 8,
    title: 'Sesi Foto Produk Kosmetik',
    category: 'Desain & Foto',
    icon: '🎨',
    badge: 'Sesi 3 Jam + 20 Retouch • 1 Hari',
    description:
      'Shooting produk kosmetik di studio — flat lay, lifestyle, dan close-up tekstur. Hasil 20 foto retouch siap posting e-commerce.',
  },
];

const TESTIMONIALS = [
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
      'Sewa kamerasnya gampang, diantar ke kos dan ada tutorial pakainya. Gimbalnya masih baru dan suaranya jernih banget. Harga 2x lebih murah dari tempat lain.',
    name: 'Salsa Maharani',
    role: 'Mahasiswa — Klien Sewa Alat',
  },
  {
    rating: 5,
    quote:
      'Awalnya ragu minta bantu nulis laporan TA, tapi ternyata prosesnya transparan — ada outline dulu, baru revisi bareng-bareng. Deadline aman, dosen approve tanpa banyak catatan.',
    name: 'Fajar Nugraha',
    role: 'Mahasiswa — Klien Dokumen',
  },
];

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
      <p className="font-display text-4xl font-extrabold text-champagne md:text-5xl">
        {value}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-medium tracking-wide text-charcoal/60">{label}</p>
    </div>
  );
}

export default function Portfolio({ portfolios: _portfolios }) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  const visible =
    activeFilter === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <Layout>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden bg-navy-dark py-20 md:py-24">
        <div className="hero-grid absolute inset-0 opacity-30" />
        <div className="animate-float-blob pointer-events-none absolute -top-20 right-[-5%] h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
        <div className="animate-float-blob-slow pointer-events-none absolute bottom-[-10%] left-[-8%] h-80 w-80 rounded-full bg-navy-light/80 blur-3xl" />
        <EmblemField className="opacity-40" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
            Portofolio
          </p>
          <h1 className="mb-5 font-display text-4xl font-extrabold tracking-tight text-ivory md:text-5xl lg:text-6xl">
            Karya untuk Mahasiswa & Kreator
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-ivory/60 md:text-lg">
            Dari editing video tugas, website startup kampus, desain logo UMKM,
            hingga sewa kamera dan bantuan akademik — ini beberapa project yang
            sudah kami kerjakan.
          </p>
        </div>
      </section>

      {/* ===== Social proof bar ===== */}
      <section className="border-y border-charcoal/10 bg-ivory py-10 md:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            <Stat value="50" suffix="+" label="Proyek Selesai" />
            <Stat value="40" suffix="+" label="Klien Mahasiswa & Umum" />
            <Stat value="5" label="Layanan Terpadu" />
          </div>
        </div>
      </section>

      {/* ===== Filter + Grid ===== */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-col items-center gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                Lihat Karya Kami
              </p>
              <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
                Project Pilihan
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                    activeFilter === f
                      ? 'border-champagne bg-champagne text-navy'
                      : 'border-charcoal/25 bg-ivory text-charcoal/70 hover:border-champagne/60'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>

          {visible.length === 0 ? (
            <Reveal>
              <div className="rounded-2xl border border-dashed border-charcoal/30 bg-ivory p-16 text-center">
                <p className="font-mono text-sm text-charcoal/60">
                  Belum ada project di kategori ini.
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm transition-all duration-300 hover:border-champagne/50 hover:shadow-[0_18px_50px_-15px_rgba(198,167,110,0.3)]">
                    {/* Icon header */}
                    <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-navy">
                      <div className="flex h-full w-full items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110">
                        <span className="text-6xl">{p.icon}</span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="absolute bottom-4 left-5 right-5 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne">
                          {p.category}
                        </p>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="mb-2 font-display text-base font-semibold text-navy">
                        {p.title}
                      </h3>
                      <span className="mb-3 inline-block w-fit rounded-full border border-champagne/30 bg-champagne/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-champagne-dark">
                        {p.badge}
                      </span>
                      <p className="text-sm leading-relaxed text-charcoal/70">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== Testimoni ===== */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
              Testimoni Klien
            </p>
            <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
              Kata Mereka
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="flex h-full flex-col rounded-2xl border border-charcoal/15 bg-ivory p-6 shadow-sm transition-all duration-300 hover:border-champagne/40 hover:shadow-[0_16px_48px_-12px_rgba(198,167,110,0.3)]">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex gap-0.5 text-champagne">
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <Star key={s} />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wide text-charcoal/40">
                      Verifikasi
                    </span>
                  </div>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-charcoal/80">
                    "{t.quote}"
                  </p>
                  <div>
                    <p className="font-display text-sm font-semibold text-navy">{t.name}</p>
                    <p className="text-xs text-charcoal/50">{t.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA banner ===== */}
      <section className="relative overflow-hidden bg-navy py-20 md:py-24">
        <div className="hero-grid absolute inset-0 opacity-25" />
        <div className="animate-float-blob pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-champagne/10 blur-3xl" />
        <div className="animate-float-blob-slow pointer-events-none absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-navy-light/40 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="mb-4 font-display text-3xl font-bold text-ivory md:text-4xl">
              Mau Konsultasi Proyek / Tugas / Sewa Alat?
            </h2>
            <p className="mb-8 text-base leading-relaxed text-ivory/60">
              Cerita kebutuhanmu ke tim Vezta Studio — mulai dari video tugas,
              website kampus, desain UMKM, sampai rental alat. Kami bantu
              carikan solusi yang paling pas buat kamu.
            </p>
            <MagneticButton
              href={waUrl}
              target="_blank"
              className="inline-block rounded-full bg-champagne px-10 py-4 text-base font-semibold text-navy shadow-xl shadow-champagne/20 transition-colors hover:bg-champagne-light"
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
    </Layout>
  );
}
