import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FALLBACK_IMAGE, optimizeImage } from '../data/siteContent';

/**
 * ImageLightbox — modal layar penuh untuk memperbesar & melihat detail foto
 * dengan transisi pop-in ringan.
 */
export default function ImageLightbox({ src, alt = '', caption = '', onClose }) {
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    if (!src) return null;

    const fullSrc = optimizeImage(src, 1400, 85);

    return createPortal(
        <div
            className="animate-backdrop-in fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-3 sm:p-6"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={alt || 'Pratinjau Foto'}
        >
            <div
                className="animate-modal-in relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Top bar */}
                <div className="mb-3 flex w-full items-center justify-between gap-3 px-1">
                    <p className="truncate text-sm font-medium text-ivory/90">
                        {caption || alt || 'Detail Foto'}
                    </p>
                    <div className="flex shrink-0 items-center gap-2">
                        <a
                            href={fullSrc}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-animated rounded-full border border-champagne/40 bg-navy px-3.5 py-1.5 text-xs font-semibold text-champagne hover:bg-champagne hover:text-navy"
                        >
                            Buka Asli ↗
                        </a>
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn-pill flex h-9 w-9 items-center justify-center rounded-full bg-ivory/15 text-ivory hover:bg-ivory hover:text-navy"
                            aria-label="Tutup pratinjau"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Image frame */}
                <div className="flex max-h-[80vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-champagne/25 bg-navy-dark shadow-2xl">
                    <img
                        src={fullSrc}
                        alt={alt}
                        onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="max-h-[80vh] w-auto max-w-full object-contain"
                    />
                </div>
            </div>
        </div>,
        document.body
    );
}
