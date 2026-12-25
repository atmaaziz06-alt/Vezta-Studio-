import React from 'react';
import { Link } from '@inertiajs/react';
import Reveal from './Reveal';
import { FALLBACK_IMAGE, getHomeServiceThumbnail, optimizeImage } from '../data/siteContent';

const categoryMeta = (cat) => {
    const name = (cat.name || '').toLowerCase();
    if (name.includes('video') || name.includes('film')) {
        return { label: 'Video & Film', query: 'video' };
    }
    if (name.includes('web') || name.includes('site') || name.includes('aplikasi')) {
        return { label: 'Website & App', query: 'website' };
    }
    if (name.includes('desain') || name.includes('design') || name.includes('brand') || name.includes('logo') || name.includes('foto') || name.includes('photo')) {
        return { label: 'Desain & Foto', query: 'desain' };
    }
    if (name.includes('sewa') || name.includes('alat') || name.includes('rental')) {
        return { label: 'Penyewaan', query: 'sewa' };
    }
    if (name.includes('dokumen') || name.includes('akademik') || name.includes('proposal')) {
        return { label: 'Dokumen & Akademik', query: 'dokumen' };
    }
    return { label: cat.name, query: '' };
};

export default function ServiceCard({ cat, portfolioCount, index = 0, ctaLabel = 'Lihat Paket & Harga' }) {
    const meta = categoryMeta(cat);
    const thumb = getHomeServiceThumbnail(cat.name);
    const href = meta.query ? `/layanan/katalog?category=${meta.query}` : '/layanan/katalog';

    return (
        <Reveal delay={index * 60}>
            <Link
                href={href}
                prefetch
                className="card-interactive group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm hover:border-champagne/60 hover:shadow-md"
            >
                {/* Uniform aspect ratio thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <img
                        src={optimizeImage(thumb, 560, 72)}
                        alt={cat.name}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy/25 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-champagne/40 bg-navy/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne">
                        {meta.label}
                    </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-bold text-navy sm:text-xl">
                            {cat.name}
                        </h3>
                        {typeof portfolioCount === 'number' && portfolioCount > 0 && (
                            <span className="mt-0.5 shrink-0 rounded-full bg-ivory-dark px-3 py-1 font-mono text-xs font-semibold text-champagne-dark">
                                {portfolioCount} karya
                            </span>
                        )}
                    </div>
                    {cat.description && (
                        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-charcoal/80">
                            {cat.description}
                        </p>
                    )}
                    <div className="mt-4 flex items-center justify-between pt-2">
                        <span className="text-sm font-semibold text-champagne-dark transition-colors group-hover:text-champagne">
                            {ctaLabel}
                        </span>
                        <span className="text-lg text-champagne/60 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-champagne">
                            →
                        </span>
                    </div>
                </div>
            </Link>
        </Reveal>
    );
}
