import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FALLBACK_IMAGE, buildWaUrl, optimizeImage } from '../data/siteContent';
import ImageLightbox from './ImageLightbox';

/**
 * PortfolioDetailModal — modal detail lengkap untuk setiap item portofolio,
 * dengan transisi pop-in ringan, foto klik zoom, dan tombol akses file asli.
 */
export default function PortfolioDetailModal({ project, onClose }) {
    const [zoomOpen, setZoomOpen] = useState(false);

    useEffect(() => {
        if (!project) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKeyDown = (e) => {
            if (e.key === 'Escape' && !zoomOpen) onClose();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = prevOverflow;
        };
    }, [project, zoomOpen, onClose]);

    if (!project) return null;

    const waOrderLink = buildWaUrl(
        `Halo Vezta Studio! Saya tertarik dengan karya portofolio "${project.title}" (${project.category}). Bisa konsultasi untuk proyek serupa?`
    );

    return createPortal(
        <>
            <div
                className="animate-backdrop-in fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 sm:p-5"
                onClick={onClose}
                role="dialog"
                aria-modal="true"
                aria-label={project.title}
            >
                <div
                    className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-charcoal/20 bg-ivory shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close button */}
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn-pill absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-navy/90 text-ivory hover:bg-champagne hover:text-navy"
                        aria-label="Tutup detail"
                    >
                        ✕
                    </button>

                    {/* Clickable large preview frame */}
                    <button
                        type="button"
                        onClick={() => setZoomOpen(true)}
                        className="group relative block aspect-[16/10] w-full overflow-hidden bg-navy text-left"
                        title="Klik untuk memperbesar foto"
                    >
                        <img
                            src={optimizeImage(project.thumbnail, 960, 80)}
                            alt={project.title}
                            onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/75 via-transparent to-transparent" />
                        <span className="absolute bottom-3 right-3 rounded-full bg-navy/90 px-3 py-1 font-mono text-[11px] font-medium text-ivory transition-all duration-200 group-hover:scale-105 group-hover:bg-champagne group-hover:text-navy">
                            🔍 Klik untuk perbesar
                        </span>
                        <span className="absolute bottom-3 left-4 rounded-full bg-champagne px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-navy">
                            {project.category}
                        </span>
                    </button>

                    {/* Content */}
                    <div className="p-5 sm:p-7">
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                            {project.badge && (
                                <span className="rounded-full border border-champagne/40 bg-champagne/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-champagne-dark">
                                    {project.badge}
                                </span>
                            )}
                            {project.year && (
                                <span className="rounded-full bg-ivory-dark px-2.5 py-0.5 font-mono text-[11px] text-charcoal/70">
                                    {project.year}
                                </span>
                            )}
                        </div>

                        <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                            {project.title}
                        </h3>

                        {(project.client || project.duration) && (
                            <div className="mt-3 grid grid-cols-2 gap-3 rounded-2xl border border-charcoal/10 bg-ivory-dark/40 p-3.5 text-xs">
                                {project.client && (
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/50">
                                            Klien
                                        </p>
                                        <p className="mt-0.5 font-semibold text-navy">{project.client}</p>
                                    </div>
                                )}
                                {project.duration && (
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/50">
                                            Waktu Pengerjaan
                                        </p>
                                        <p className="mt-0.5 font-semibold text-navy">{project.duration}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        <p className="mt-4 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                            {project.description}
                        </p>

                        {project.deliverables?.length > 0 && (
                            <div className="mt-5">
                                <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                                    Yang Dikerjakan &amp; Didapatkan
                                </p>
                                <ul className="grid gap-2 sm:grid-cols-2">
                                    {project.deliverables.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-2 text-sm text-charcoal/80"
                                        >
                                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-dark" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {project.tools?.length > 0 && (
                            <div className="mt-5">
                                <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                                    Aplikasi yang Dipakai
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tools.map((tool) => (
                                        <span
                                            key={tool}
                                            className="rounded-full border border-charcoal/15 bg-ivory-dark/50 px-3 py-1 text-xs font-medium text-navy"
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="mt-6 flex flex-col gap-3 border-t border-charcoal/10 pt-5 sm:flex-row">
                            {project.originalFileUrl && (
                                <a
                                    href={project.originalFileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-animated group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-champagne hover:bg-navy-light hover:shadow-lg"
                                >
                                    <span>{project.originalFileLabel || 'Buka File Asli'}</span>
                                    <span
                                        aria-hidden="true"
                                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    >
                                        ↗
                                    </span>
                                </a>
                            )}
                            <a
                                href={waOrderLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-animated inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-champagne px-5 py-3 text-sm font-semibold text-navy hover:bg-champagne-light hover:shadow-lg hover:shadow-champagne/25"
                            >
                                <span>Pesan Serupa via WA</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {zoomOpen && (
                <ImageLightbox
                    src={project.thumbnail}
                    alt={project.title}
                    caption={`${project.title} — ${project.category}`}
                    onClose={() => setZoomOpen(false)}
                />
            )}
        </>,
        document.body
    );
}
