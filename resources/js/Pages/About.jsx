import React from 'react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import EmblemField from '../Components/EmblemField';
import MagneticButton from '../Components/MagneticButton';

const WA_NUMBER = '6289620073008';
const waUrl = (text) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

/* ---------- Data ---------- */

const KEUNGGULAN = [
  {
    icon: '💰',
    title: 'Harga Ramah Mahasiswa',
    desc: 'Paket dan pricing dirancang khusus untuk budget mahasiswa. Ada diskon KTM 10%, referral, dan cicilan untuk project besar.',
  },
  {
    icon: '⏰',
    title: 'Pengerjaan Tepat Deadline',
    desc: 'Deadline tugas atau event tidak bisa diganggu gugat. Kami kerja sesuai jadwal — bahkan lebih cepat bila memungkinkan.',
  },
  {
    icon: '💬',
    title: 'Komunikatif & Revisi Mudah',
    desc: 'Semua koordinasi lewat WhatsApp. Revisi kecil bisa langsung, tanpa form formal atau meeting yang ribet.',
  },
  {
    icon: '🎓',
    title: 'Tim Berpengalaman di Bidangnya',
    desc: 'Setiap anggota fokus di domain yang mereka kuasai — jadi kamu dapat kerjaan yang lebih matang di tiap kategori.',
  },
];

const TEAM = [
  {
    name: 'Ajis',
    focus: 'Website',
    jobdesk: 'Website, Dokumen & Aplikasi',
    image: '/images/team/ajis.svg',
    waMessage:
      'Halo Ajis, saya ingin konsultasi terkait project Website / Aplikasi / Dokumen.',
  },
  {
    name: 'Azka',
    focus: 'Video & Film',
    jobdesk: 'Video, Website & Sewa Peralatan',
    image: '/images/team/azka.svg',
    waMessage:
      'Halo Azka, saya ingin konsultasi terkait project Video / Website / Sewa Peralatan.',
  },
  {
    name: 'Ben',
    focus: 'Dokumen & Akademik',
    jobdesk: 'Dokumen, Akademik & Sewa Peralatan',
    image: '/images/team/ben.svg',
    waMessage:
      'Halo Ben, saya ingin konsultasi terkait Dokumen / Akademik / Sewa Peralatan.',
  },
  {
    name: 'Rafli',
    focus: 'Logo',
    jobdesk: 'Desain, Foto & Logo',
    image: '/images/team/rafli.svg',
    waMessage:
      'Halo Rafli, saya ingin konsultasi terkait Desain / Foto / Logo.',
  },
];

const LANGKAH = [
  {
    n: 1,
    title: 'Pilih Layanan & Hubungi PIC',
    desc: 'Tentukan kategori (video, website, desain, sewa alat, dokumen), lalu klik tombol konsultasi di halaman Tim untuk langsung ke PIC yang tepat.',
  },
  {
    n: 2,
    title: 'Diskusi Konsep / Jadwal Sewa',
    desc: 'Cocokkan brief, budget, dan timeline. Untuk sewa alat, tentukan tanggal ambil-kembali dan lokasi.',
  },
  {
    n: 3,
    title: 'Pengerjaan / Pengambilan Alat',
    desc: 'Tim mulai eksekusi — editing, koding, desain, atau persiapan kit sewa. Untuk alat, ambil sesuai jadwal yang sudah disepakati.',
  },
  {
    n: 4,
    title: 'Revisi & Selesai',
    desc: 'Terima hasil, minta revisi kecil bila perlu, dan kembalikan alat sesuai jadwal. Selesai — dan siap posting / presentasi.',
  },
];

/* ---------- Sub-komponen ---------- */

function TeamCard({ member, delay }) {
  return (
    <Reveal delay={delay}>
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm transition-all duration-300 hover:border-champagne/50 hover:shadow-[0_18px_50px_-15px_rgba(198,167,110,0.3)]">
        <div className="relative aspect-square overflow-hidden bg-navy">
          <img
            src={member.image}
            alt={`Foto ${member.name}`}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-navy">
              {member.name}
            </h3>
            <span className="rounded-full border border-champagne/40 bg-champagne/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-champagne-dark">
              {member.focus}
            </span>
          </div>
          <p className="mb-4 text-xs leading-relaxed text-charcoal/60">
            <span className="font-mono text-[10px] uppercase tracking-wide text-charcoal/40">
              Bidang
            </span>
            <br />
            {member.jobdesk}
          </p>
          <div className="mt-auto">
            <a
              href={waUrl(member.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-2 text-xs font-semibold text-champagne-dark transition-all hover:bg-champagne hover:text-navy"
            >
              <svg
                width="14"
                height="14"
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
              <span>Konsultasi {member.name}</span>
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Halaman ---------- */

export default function About() {
  return (
    <Layout>
      {/* ===== Blok 1: Hero About ===== */}
      <section className="relative overflow-hidden bg-navy-dark py-24 md:py-32">
        <div className="hero-grid absolute inset-0 opacity-30" />
        <div className="animate-float-blob pointer-events-none absolute -top-20 right-[-5%] h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
        <div className="animate-float-blob-slow pointer-events-none absolute bottom-[-10%] left-[-8%] h-80 w-80 rounded-full bg-navy-light/80 blur-3xl" />
        <EmblemField className="opacity-40" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
            Tentang Kami
          </p>
          <h1 className="mb-6 font-display text-4xl font-extrabold tracking-tight text-ivory md:text-5xl lg:text-6xl">
            Satu Tempat untuk Semua Kebutuhan Kreatif, Digital &amp; Akademik
            Mahasiswa
          </h1>
          <p className="text-base leading-relaxed text-ivory/70 md:text-lg">
            Vezta Studio bukan sekadar jasa edit video. Kami membantu
            mahasiswa dan kreator muda lewat 5 layanan terpadu — video &amp;
            film, website &amp; aplikasi, desain &amp; foto, sewa peralatan,
            sampai bantuan dokumen &amp; akademik. Semua dengan harga yang
            ramah kantong mahasiswa.
          </p>
        </div>
      </section>

      {/* ===== Blok 2: Keunggulan ===== */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                Kenapa Vezta Studio
              </p>
              <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
                Dibuat untuk Mahasiswa, Buat Kebutuhan Nyata
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEUNGGULAN.map((item, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="flex h-full flex-col rounded-2xl border border-charcoal/15 bg-ivory p-6 shadow-sm transition-all duration-300 hover:border-champagne/50 hover:shadow-[0_18px_50px_-15px_rgba(198,167,110,0.3)]">
                  <div className="mb-4 text-3xl">{item.icon}</div>
                  <h3 className="mb-2 font-display text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-charcoal/70">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Blok 3: Tim Kami ===== */}
      <section className="relative overflow-hidden bg-navy py-20 md:py-24">
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
                Tim Kami
              </p>
              <h2 className="mb-4 font-display text-3xl font-bold text-ivory md:text-4xl">
                Orang di Balik Setiap Project
              </h2>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ivory/60">
                Empat orang, empat fokus. Konsultasi langsung dengan PIC yang
                paling paham di bidangnya — tanpa bolak-balik.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member, i) => (
              <TeamCard key={member.name} member={member} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== Blok 4: Alur Kerja ===== */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                Cara Pesan
              </p>
              <h2 className="mb-3 font-display text-3xl font-bold text-navy md:text-4xl">
                Alur Kerja 4 Langkah
              </h2>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-charcoal/60">
                Berlaku untuk semua layanan — jasa, produksi, maupun sewa
                alat. Prosesnya singkat dan bisa dilacak via WhatsApp.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {LANGKAH.map((step, i) => (
              <Reveal key={step.n} delay={i * 120}>
                <div className="relative flex h-full flex-col items-start gap-3 rounded-2xl border border-charcoal/15 bg-ivory p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne font-display text-xl font-bold text-navy">
                    {step.n}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-charcoal/70">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Blok 5: Kontak & Sosial ===== */}
      <section className="relative overflow-hidden bg-navy-dark py-20 md:py-24">
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="animate-float-blob pointer-events-none absolute -top-20 left-[-10%] h-80 w-80 rounded-full bg-champagne/10 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
              Hubungi Kami
            </p>
            <h2 className="mb-6 font-display text-3xl font-bold text-ivory md:text-4xl">
              Siap Mulai Project?
            </h2>

            <div className="flex flex-col items-center gap-6">
              <MagneticButton
                href={waUrl('Halo Vezta Studio! Saya mau konsultasi kebutuhan project / tugas / sewa alat saya.')}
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
                  <span>WhatsApp Utama</span>
                </span>
              </MagneticButton>

              <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-ivory/70">
                <a
                  href="https://instagram.com/veztastudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-champagne"
                >
                  Instagram: @veztastudio
                </a>
                <a
                  href="https://tiktok.com/@veztastudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-champagne"
                >
                  TikTok: @veztastudio
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
