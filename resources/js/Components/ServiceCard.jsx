import React from 'react';
import { Link } from '@inertiajs/react';
import Reveal from './Reveal';
import useTilt from '../Hooks/useTilt';

/* Maps a category name to a gradient + icon + short label so each
   service card gets a distinct visual even before real images exist. */
const categoryVisual = (cat) => {
    const name = (cat.name || '').toLowerCase();
    if (name.includes('video') || name.includes('film')) {
        return { gradient: 'from-navy via-[#1b2b4a] to-navy-dark', icon: 'play', label: 'Video & Film' };
    }
    if (name.includes('foto') || name.includes('photo') || name.includes('wedding')) {
        return { gradient: 'from-[#2d2a22] via-charcoal to-navy-dark', icon: 'camera', label: 'Fotografi' };
    }
    if (name.includes('audio') || name.includes('sound') || name.includes('musik')) {
        return { gradient: 'from-[#1a1d2b] via-navy to-[#3a2f20]', icon: 'wave', label: 'Audio' };
    }
    if (name.includes('web') || name.includes('site') || name.includes('aplikasi')) {
        return { gradient: 'from-navy-dark via-charcoal to-[#263048]', icon: 'code', label: 'Website' };
    }
    if (name.includes('cahaya') || name.includes('light')) {
        return { gradient: 'from-[#2a2416] via-[#3d341f] to-navy-dark', icon: 'glow', label: 'Lighting' };
    }
    if (name.includes('desain') || name.includes('design') || name.includes('brand') || name.includes('logo')) {
        return { gradient: 'from-[#2a1e2b] via-[#3a2a3d] to-navy-dark', icon: 'pen', label: 'Desain' };
    }
    if (name.includes('dokumen') || name.includes('proposal') || name.includes('dok') || name.includes('report')) {
        return { gradient: 'from-[#1a2a2b] via-[#24383a] to-navy-dark', icon: 'doc', label: 'Dokumen' };
    }
    if (name.includes('konten') || name.includes('sosmed')) {
        return { gradient: 'from-[#201a28] via-charcoal to-navy-dark', icon: 'spark', label: 'Konten' };
    }
    return { gradient: 'from-navy via-charcoal to-navy-dark', icon: 'spark', label: cat.name };
};

function CategoryIcon({ type }) {
    const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
    const paths = {
        play: <><circle cx="12" cy="12" r="10" /><path d="M10 8.5 L16 12 L10 15.5 Z" fill="currentColor" stroke="none" /></>,
        camera: <><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13" r="3.5" /></>,
        wave: <path d="M2 12h2 M6 8v8 M10 5v14 M14 8v8 M18 10v4 M22 12h0" />,
        code: <path d="M8 6 L3 12 L8 18 M16 6 L21 12 L16 18 M13 4 L11 20" />,
        glow: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2 M12 20v2 M2 12h2 M20 12h2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4" /></>,
        pen: <><path d="M4 20 L14 10 L17 13 L7 23 L4 20 Z M14 10 L19 5 L22 8 L17 13" /><circle cx="6" cy="18" r="0.8" fill="currentColor" stroke="none" /></>,
        doc: <><path d="M6 3 H14 L18 7 V21 H6 Z" /><path d="M14 3 V7 H18" /><path d="M9 12 H15 M9 16 H15 M9 8 H11" /></>,
        spark: <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" />,
    };
    return (
        <svg width="44" height="44" viewBox="0 0 24 24" {...common}>
            {paths[type] || paths.spark}
        </svg>
    );
}

/* A single service category as a large 3D-tilt card with a gradient
   visual header (icon + label), the category name, a one-line
   description, a portfolio-count badge and a "Pesan" action. */
export default function ServiceCard({ cat, portfolioCount, index = 0, ctaLabel = 'Pesan Layanan' }) {
    const { ref, onMove, onLeave } = useTilt(8);
    const v = categoryVisual(cat);

    return (
        <Reveal delay={index * 90}>
            <div
                ref={ref}
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                className="group relative overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_60px_-15px_rgba(198,167,110,0.35)] will-change-transform"
                data-cursor="hover"
            >
                <div className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${v.gradient}`}>
                    <div className="absolute inset-0 hero-grid opacity-60" />
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-champagne/15 blur-3xl" />
                    <div className="relative text-champagne transition-transform duration-500 group-hover:scale-110">
                        <CategoryIcon type={v.icon} />
                    </div>
                    <span className="absolute left-5 top-5 rounded-full border border-champagne/40 bg-navy/50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne">
                        {v.label}
                    </span>
                </div>

                <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-bold text-navy">{cat.name}</h3>
                        <span className="mt-1 shrink-0 rounded-full bg-ivory-dark px-3 py-1 font-mono text-xs font-semibold text-champagne-dark">
                            {portfolioCount} karya
                        </span>
                    </div>
                    {cat.description && (
                        <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{cat.description}</p>
                    )}
                    <div className="mt-4 flex items-center justify-between">
                        <Link
                            href="/layanan/katalog"
                            className="text-sm font-semibold text-champagne-dark transition-colors hover:text-champagne"
                        >
                            {ctaLabel}
                        </Link>
                        <span className="text-xl text-champagne/50 transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                    </div>
                </div>
            </div>
        </Reveal>
    );
}
