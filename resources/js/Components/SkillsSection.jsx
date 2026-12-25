import React from 'react';
import Reveal from './Reveal';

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
            { name: 'Golang', desc: 'Back-end berkinerja tinggi' },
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

function Monogram({ label }) {
    return (
        <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy font-display text-xs font-bold text-champagne"
            aria-hidden="true"
        >
            {label.charAt(0).toUpperCase()}
        </span>
    );
}

function SkillCard({ group, index }) {
    return (
        <Reveal delay={index * 30}>
            <div className="card-interactive flex h-full flex-col rounded-2xl border border-champagne/25 bg-ivory p-5 shadow-sm hover:border-champagne/60 sm:p-6">
                <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10 font-display text-base text-champagne-dark">
                        {group.icon}
                    </span>
                    <span className="font-mono text-xs font-semibold text-champagne-dark/70">
                        0{index + 1}
                    </span>
                    <span className="ml-auto rounded-full border border-charcoal/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal/60">
                        {group.tools.length} tools
                    </span>
                </div>

                <h3 className="mb-1 font-display text-xl font-bold text-navy sm:text-2xl">
                    {group.title}
                </h3>
                <p className="mb-4 text-sm text-charcoal/70">{group.desc}</p>

                <ul className="flex flex-col gap-1">
                    {group.tools.map((tool) => (
                        <li
                            key={tool.name}
                            className="flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-navy/[0.04]"
                        >
                            <Monogram label={tool.name} />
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
        <section className="py-14 sm:py-20 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                    <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                Kemampuan
                            </p>
                            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                Skills &amp; Toolkit
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
                            Perpaduan skill kreatif, AI, dan teknologi yang kami gunakan untuk
                            menghasilkan karya berkualitas.
                        </p>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {SKILL_GROUPS.map((group, i) => (
                        <SkillCard key={group.title} group={group} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
