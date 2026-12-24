import React, { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

/**
 * SkillsSection — "Skills & Toolkit"
 * Daftar skill/keahlian studio: 4 kartu kategori (Desain, Prompting AI,
 * Programming, Office), tiap kartu berisi tool-tool dengan ikon monogram.
 *
 * Modern & elegant (navy/champagne) + effect "flow":
 *  - reveal stagger (atas→bawah) saat section masuk view
 *  - tiap baris tool slide-in berurutan
 *  - hover: baris geser + sheen cahaya champagne + ikon membesar
 */

const SKILL_GROUPS = [
  {
    icon: '✎',
    title: 'Desain',
    desc: 'Visual & graphic untuk brand Anda',
    tools: [
      { name: 'Canva', desc: 'Desain cepat, template siap pakai' },
      { name: 'Figma', desc: 'UI/UX & prototyping' },
      { name: 'Adobe Photoshop', desc: 'Retouch & manipulasi foto' },
      { name: 'Adobe Premiere', desc: 'Edit & grading video' },
      { name: 'Adobe After Effect', desc: 'Motion graphics & VFX' },
      { name: 'Affinity', desc: 'Editing pro, sekali bayar' },
      { name: 'CapCut', desc: 'Edit video & caption' },
    ],
  },
  {
    icon: '⚡',
    title: 'Prompting AI',
    desc: 'Manfaatkan AI untuk hasil terbaik',
    tools: [
      { name: 'ChatGPT', desc: 'Riset, naskah, ide' },
      { name: 'Gemini', desc: 'Asisten multimodal' },
      { name: 'Google Flow', desc: 'Generasi video AI' },
      { name: 'Claude AI', desc: 'Analisis & penulisan' },
      { name: 'Notebook LM', desc: 'Riset & rangkuman' },
    ],
  },
  {
    icon: '⌨',
    title: 'Programming',
    desc: 'Bangun web & otomasi',
    tools: [
      { name: 'HTML', desc: 'Struktur halaman' },
      { name: 'CSS', desc: 'Styling & layout' },
      { name: 'JavaScript', desc: 'Interaktivitas' },
      { name: 'Laravel', desc: 'Back-end PHP & API' },
      { name: 'React.js', desc: 'Front-end modern' },
      { name: 'Python', desc: 'Skrip, otomasi & AI' },
      { name: 'Golang', desc: 'Back-end & service berkinerja tinggi' },
      { name: 'Tailwind CSS', desc: 'Utility-first styling' },
    ],
  },
  {
    icon: '✦',
    title: 'Office',
    desc: 'Dokumentasi & kolaborasi',
    tools: [
      { name: 'Google Meet', desc: 'Rapat online' },
      { name: 'Google Docs', desc: 'Dokumen bersama' },
      { name: 'Google Spreadsheet', desc: 'Data & spreadsheet' },
      { name: 'Zoom', desc: 'Video conference' },
      { name: 'Notion', desc: 'Catatan & database' },
      { name: 'Google Drive', desc: 'Penyimpanan cloud' },
    ],
  },
];

/* Monogram icon — huruf awal dalam kotak gradient navy→charcoal.
   Nanti tinggal ganti dengan <img> logo asli per tool kalau sudah ada. */
function Monogram({ label }) {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-navy to-charcoal font-display text-sm font-bold text-champagne shadow-sm ring-1 ring-champagne/20 transition-transform duration-300 group-hover/t:scale-110"
      aria-hidden="true"
    >
      {label.charAt(0).toUpperCase()}
    </span>
  );
}

function SkillCard({ group, index }) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <Reveal delay={index * 90}>
      <div
        ref={ref}
        className="skill-card group relative overflow-hidden rounded-2xl border border-champagne/25 bg-ivory p-6 shadow-sm transition-all duration-300 hover:border-champagne/60 hover:shadow-[0_20px_55px_-20px_rgba(198,167,110,0.45)]"
      >
        {/* sheen flow — garis cahaya champagne yang melintasi kartu saat hover */}
        <div className="skill-sheen pointer-events-none absolute inset-0" />

        {/* header */}
        <div className="relative z-10 mb-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10 font-display text-lg text-champagne-dark">
            {group.icon}
          </span>
          <span className="font-mono text-xs font-semibold text-champagne-dark/70">
            0{index + 1}
          </span>
          <span className="ml-auto rounded-full border border-charcoal/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal/60">
            {group.tools.length} tools
          </span>
        </div>

        <h3 className="relative z-10 mb-1 font-display text-2xl font-bold text-navy">
          {group.title}
        </h3>
        <p className="relative z-10 mb-5 text-sm text-charcoal/70">{group.desc}</p>

        {/* list tool */}
        <ul className="relative z-10 flex flex-col gap-1">
          {group.tools.map((tool, i) => (
            <li
              key={tool.name}
              className={`tool-row flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-300 group-hover/t:bg-navy/[0.04] ${
                inView ? '' : 'tool-row-hidden'
              }`}
              style={
                inView
                  ? {
                      animation: 'tool-enter 0.5s ease both',
                      animationDelay: `${120 + i * 70}ms`,
                    }
                  : undefined
              }
            >
              <span className="group/t">
                <Monogram label={tool.name} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-navy">
                  {tool.name}
                </p>
                <p className="truncate text-xs text-charcoal/60">{tool.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function SkillsSection() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                Kemampuan
              </p>
              <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
                Skills &amp; Toolkit
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
              Perpaduan skill kreatif, AI, dan teknologi yang kami gunakan untuk
              menghasilkan karya berkualitas.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, i) => (
            <SkillCard key={group.title} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
