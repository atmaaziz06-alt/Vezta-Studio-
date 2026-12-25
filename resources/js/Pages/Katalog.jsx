import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import ImageLightbox from '../Components/ImageLightbox';
import AnimatedServiceIcon, {
    ServiceGlyph,
    resolveServiceIconType,
} from '../Components/AnimatedServiceIcon';
import {
    FALLBACK_IMAGE,
    FAQ_ITEMS,
    SITE_CONFIG,
    buildWaUrl,
    getServiceExamples,
    optimizeImage,
} from '../data/siteContent';

const CATEGORY_ICONS = {
    video: '🎬',
    website: '💻',
    desain: '🎨',
    sewa: '📷',
    dokumen: '📄',
};

const formatRupiah = (v) => 'Rp ' + Number(v).toLocaleString('id-ID');

/* Bangun link WhatsApp berisi ringkasan paket yang dipilih */
function waOrderUrl(cat, item) {
    const features = item.bullets?.length
        ? item.bullets.map((f) => `• ${f}`).join('\n')
        : '• (sesuai detail paket)';
    const lines = [
        `Halo Admin Vezta Studio, saya tertarik dengan layanan ${cat?.name || ''} ini:`,
        '',
        `*${item.package}* (${item.price || 'Harga sesuai kesepakatan'})`,
        features,
        '',
        'Boleh tanya-tanya dulu atau langsung lanjut pesan? Terima kasih!',
    ];
    return buildWaUrl(lines.join('\n'));
}

/* Link WhatsApp untuk permintaan khusus di luar katalog */
function waCustomRequestUrl() {
    const message = [
        'Halo Admin Vezta Studio! 👋',
        '',
        'Saya ingin menanyakan layanan khusus yang belum ada di daftar harga.',
        '',
        'Kebutuhan saya:',
        'Perkiraan deadline:',
        '',
        'Mohon info estimasi harga dan ketersediaannya. Terima kasih!',
    ].join('\n');
    return buildWaUrl(message);
}

/* ---------- Video Custom addon configurator modal ---------- */
function VideoCustomModal({ item, cat, onClose }) {
    const services = item.addonServices || [];
    const examples = getServiceExamples(item, cat.id);
    const [zoomImage, setZoomImage] = useState(null);

    const [duration, setDuration] = useState(1);
    const [selections, setSelections] = useState(() => {
        const s = {};
        services.forEach((svc) => {
            s[svc.id] = {
                enabled: false,
                qty: svc.type === 'per_revisi' ? 0 : 1,
            };
        });
        return s;
    });

    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e) => {
            if (e.key === 'Escape' && !zoomImage) onClose();
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [zoomImage, onClose]);

    const getEffectivePrice = (svc) => {
        if (svc.type === 'dynamic') {
            const threshold = svc.priceThreshold || 5;
            const highPrice = svc.priceHigh ?? svc.price;
            return duration > threshold ? highPrice : svc.price;
        }
        return svc.price;
    };

    const getLineTotal = (svc) => {
        const sel = selections[svc.id];
        if (!sel?.enabled) return 0;
        if (svc.type === 'per_min') return getEffectivePrice(svc) * duration;
        if (svc.type === 'per_revisi') return getEffectivePrice(svc) * sel.qty;
        return getEffectivePrice(svc);
    };

    const total = services.reduce((sum, svc) => sum + getLineTotal(svc), 0);
    const enabledCount = services.filter((svc) => selections[svc.id]?.enabled).length;

    const handleToggle = (id) => {
        setSelections((prev) => ({ ...prev, [id]: { ...prev[id], enabled: !prev[id]?.enabled } }));
    };

    const handleRevisiChange = (id, val) => {
        const qty = Math.max(0, parseInt(val, 10) || 0);
        setSelections((prev) => ({ ...prev, [id]: { ...prev[id], qty } }));
    };

    const handleDurationChange = (val) => {
        const d = Math.max(1, parseInt(val, 10) || 1);
        setDuration(d);
    };

    const formatSvcUnit = (svc) => {
        if (svc.type === 'per_min') return `${formatRupiah(getEffectivePrice(svc))} / menit`;
        if (svc.type === 'per_revisi') return `${formatRupiah(svc.price)} / revisi`;
        if (svc.type === 'dynamic') {
            const threshold = svc.priceThreshold || 5;
            const highPrice = svc.priceHigh ?? svc.price * 2;
            return `≤ ${threshold} mnt: ${formatRupiah(svc.price)} · > ${threshold} mnt: ${formatRupiah(highPrice)}`;
        }
        return formatRupiah(svc.price);
    };

    const handleSubmit = () => {
        const lines = services
            .filter((svc) => selections[svc.id]?.enabled)
            .map((svc) => {
                const sel = selections[svc.id];
                let desc = svc.name;
                if (svc.type === 'per_min') {
                    desc += ` × ${duration} menit — ${formatRupiah(getLineTotal(svc))}`;
                } else if (svc.type === 'per_revisi') {
                    desc += ` × ${sel.qty} revisi — ${formatRupiah(getLineTotal(svc))}`;
                } else {
                    desc += ` — ${formatRupiah(getLineTotal(svc))}`;
                }
                return desc;
            });

        const detailStr = lines.length > 0
            ? lines.join('\n')
            : 'Video Custom — konsultasi langsung dengan admin';

        const waText = [
            'Halo Admin Vezta Studio, saya ingin pesan paket Video Custom:',
            '',
            `Perkiraan durasi: ${duration} menit`,
            detailStr,
            total > 0 ? `Perkiraan total: ${formatRupiah(total)}` : null,
            '',
            'Mohon info jadwal pengerjaannya ya. Terima kasih!',
        ].filter(Boolean);
        window.open(buildWaUrl(waText.join('\n')), '_blank', 'noopener,noreferrer');
        onClose();
    };

    return createPortal(
        <>
            <div
                className="animate-backdrop-in fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 sm:p-5"
                onClick={onClose}
                role="dialog"
                aria-modal="true"
            >
                <div
                    className="animate-modal-in relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-charcoal/20 bg-ivory p-5 shadow-2xl sm:p-7"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn-pill absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-dark text-charcoal hover:bg-charcoal hover:text-ivory"
                        aria-label="Tutup"
                    >
                        ✕
                    </button>

                    <div className="mb-4 flex items-start gap-3 pr-10">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-champagne/35 bg-navy text-champagne shadow-sm">
                            <ServiceGlyph
                                type={resolveServiceIconType(item.package, cat.id)}
                                className="h-7 w-7"
                            />
                        </div>
                        <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                                Atur Sendiri Sesuai Kebutuhan
                            </p>
                            <h3 className="font-display text-xl font-bold text-navy sm:text-2xl">
                                {item.package}
                            </h3>
                        </div>
                    </div>

                    {/* Large clickable preview image */}
                    {examples[0] && (
                        <button
                            type="button"
                            onClick={() => setZoomImage(examples[0])}
                            className="group relative mb-5 block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-charcoal/15 bg-navy text-left"
                        >
                            <img
                                src={optimizeImage(examples[0].url, 960, 80)}
                                alt={examples[0].label || item.package}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = FALLBACK_IMAGE;
                                }}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-transparent to-transparent" />
                            <span className="absolute bottom-3 right-3 rounded-full bg-navy/90 px-3 py-1 font-mono text-[11px] text-ivory transition-colors group-hover:bg-champagne group-hover:text-navy">
                                🔍 Klik foto untuk perbesar
                            </span>
                        </button>
                    )}

                    {/* Step 1: duration input */}
                    <div className="mb-6 rounded-2xl border border-charcoal/10 bg-ivory-dark/30 p-4">
                        <label className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-navy">
                            Langkah 1 · Perkiraan Durasi Video (Menit)
                        </label>
                        <div className="flex items-center gap-3">
                            <input
                                type="number"
                                min={1}
                                value={duration}
                                onChange={(e) => handleDurationChange(e.target.value)}
                                className="w-24 rounded-xl border border-champagne/50 bg-ivory px-3 py-2 text-center font-display text-lg font-bold text-navy outline-none focus:border-champagne focus:ring-2 focus:ring-champagne/20"
                            />
                            <span className="text-xs font-medium text-charcoal/70">menit (harga per menit di bawah otomatis menyesuaikan)</span>
                        </div>
                    </div>

                    {/* Step 2: addon services */}
                    <div className="mb-5">
                        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-navy">
                            Langkah 2 · Centang Fitur yang Anda Butuhkan
                        </p>
                        <div className="space-y-2.5">
                            {services.map((svc) => {
                                const sel = selections[svc.id];
                                const isEnabled = sel?.enabled;
                                const lineTotal = getLineTotal(svc);

                                return (
                                    <div
                                        key={svc.id}
                                        onClick={() => handleToggle(svc.id)}
                                        className={`cursor-pointer rounded-2xl border p-4 transition-colors ${
                                            isEnabled
                                                ? 'border-champagne bg-champagne/10 shadow-sm'
                                                : 'border-charcoal/15 bg-ivory hover:border-champagne/50'
                                        }`}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex min-w-0 flex-1 items-start gap-3">
                                                <span
                                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                                                        isEnabled
                                                            ? 'border-champagne bg-champagne text-navy'
                                                            : 'border-charcoal/30 bg-ivory'
                                                    }`}
                                                >
                                                    {isEnabled && <span className="text-[11px] font-bold">✓</span>}
                                                </span>

                                                <div className="min-w-0 flex-1">
                                                    <p className={`text-sm font-semibold ${isEnabled ? 'text-navy' : 'text-charcoal/80'}`}>
                                                        {svc.name}
                                                    </p>
                                                    {svc.desc && (
                                                        <p className="mt-1 text-xs leading-relaxed text-charcoal/65">
                                                            {svc.desc}
                                                        </p>
                                                    )}
                                                    <p className="mt-1.5 font-mono text-[11px] font-semibold text-champagne-dark">
                                                        {formatSvcUnit(svc)}
                                                    </p>
                                                </div>
                                            </div>

                                            {svc.type === 'per_revisi' && isEnabled && (
                                                <div
                                                    className="flex items-center gap-1.5"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRevisiChange(svc.id, sel.qty - 1)}
                                                        disabled={sel.qty <= 0}
                                                        className={`flex h-7 w-7 items-center justify-center rounded-full border text-sm font-bold ${
                                                            sel.qty > 0
                                                                ? 'border-champagne/50 text-navy hover:bg-champagne/15'
                                                                : 'border-charcoal/15 text-charcoal/30'
                                                        }`}
                                                    >
                                                        −
                                                    </button>
                                                    <span className="w-6 text-center font-mono text-sm font-bold text-navy">
                                                        {sel.qty}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRevisiChange(svc.id, sel.qty + 1)}
                                                        className="flex h-7 w-7 items-center justify-center rounded-full border border-champagne/50 text-sm font-bold text-navy hover:bg-champagne/15"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            )}
                                        </div>

                                        {isEnabled && (
                                            <p className="mt-2 text-right font-mono text-xs font-bold text-champagne-dark">
                                                Subtotal: {formatRupiah(lineTotal)}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Step 3: summary */}
                    <div className="mb-5 rounded-2xl border border-champagne/30 bg-ivory-dark/40 p-4">
                        <div className="flex items-center justify-between gap-2">
                            <div>
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal/55">
                                    Perkiraan Biaya
                                </p>
                                <p className="text-xs text-charcoal/70">
                                    {enabledCount} fitur dipilih · Durasi {duration} menit
                                </p>
                            </div>
                            <p className="font-display text-2xl font-extrabold text-champagne-dark">
                                {enabledCount > 0 ? formatRupiah(total) : 'Rp 0'}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleSubmit}
                        className="btn-animated w-full rounded-full bg-champagne px-5 py-3.5 text-center text-sm font-semibold text-navy shadow-lg shadow-champagne/20 hover:bg-champagne-light"
                    >
                        Kirim Pilihan Ini ke WhatsApp Admin {enabledCount > 0 ? `(${formatRupiah(total)})` : ''}
                    </button>

                    <p className="mt-3 text-center text-xs text-charcoal/55">
                        ✓ Tanya-tanya dulu gratis · Belum langsung bayar · WA Admin: {SITE_CONFIG.waNumber}
                    </p>
                </div>
            </div>

            {zoomImage && (
                <ImageLightbox
                    src={zoomImage.url}
                    alt={zoomImage.label || item.package}
                    caption={`${item.package} — ${zoomImage.label || 'Contoh Hasil'}`}
                    onClose={() => setZoomImage(null)}
                />
            )}
        </>,
        document.body
    );
}

/* ---------- Service Detail Modal (with enlarged clickable example photo) ---------- */
function Modal({ item, cat, onClose }) {
    const isVideoCustom = item.addonServices?.length > 0;
    const examples = getServiceExamples(item, cat.id);
    const [activeImgIdx, setActiveImgIdx] = useState(0);
    const [zoomOpen, setZoomOpen] = useState(false);

    useEffect(() => {
        setActiveImgIdx(0);
    }, [item]);

    useEffect(() => {
        if (isVideoCustom) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e) => {
            if (e.key === 'Escape' && !zoomOpen) onClose();
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [isVideoCustom, zoomOpen, onClose]);

    if (isVideoCustom) {
        return <VideoCustomModal item={item} cat={cat} onClose={onClose} />;
    }

    const activeExample = examples[activeImgIdx] || examples[0];

    return createPortal(
        <>
            <div
                className="animate-backdrop-in fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 sm:p-5"
                onClick={onClose}
                role="dialog"
                aria-modal="true"
                aria-label={item.package}
            >
                <div
                    className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-charcoal/20 bg-ivory p-5 shadow-2xl sm:p-7"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* close */}
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn-pill absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-dark text-charcoal hover:bg-charcoal hover:text-ivory"
                        aria-label="Tutup"
                    >
                        ✕
                    </button>

                    {/* header */}
                    <div className="mb-4 flex items-start gap-3.5 pr-10">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-champagne/35 bg-navy text-champagne shadow-sm">
                            <ServiceGlyph
                                type={resolveServiceIconType(item.package, cat.id)}
                                className="h-7 w-7"
                            />
                        </div>
                        <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                                {cat.name}
                            </p>
                            <h3 className="font-display text-xl font-bold text-navy sm:text-2xl">
                                {item.package}
                            </h3>
                            {item.badges?.length > 0 && (
                                <div className="mt-1.5 flex flex-wrap gap-1.5">
                                    {item.badges.map((b, i) => (
                                        <span
                                            key={i}
                                            className="rounded-full bg-champagne/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-champagne-dark"
                                        >
                                            {b}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Enlarged clickable service detail example photo */}
                    {activeExample && (
                        <div className="mb-5">
                            <p className="mb-2 text-xs font-semibold text-charcoal/65">
                                Contoh Hasil Layanan · <span className="text-champagne-dark">Klik foto untuk memperbesar</span>
                            </p>
                            <button
                                type="button"
                                onClick={() => setZoomOpen(true)}
                                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-charcoal/15 bg-navy text-left shadow-sm"
                                title="Klik untuk memperbesar foto"
                            >
                                <img
                                    src={optimizeImage(activeExample.url, 960, 80)}
                                    alt={activeExample.label || item.package}
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-transparent to-transparent" />
                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                                    {activeExample.label && (
                                        <span className="truncate rounded-full bg-navy/90 px-3 py-1 text-xs font-medium text-ivory">
                                            {activeExample.label}
                                        </span>
                                    )}
                                    <span className="ml-auto shrink-0 rounded-full bg-champagne px-3 py-1 font-mono text-[11px] font-bold text-navy shadow-sm transition-transform group-hover:scale-105">
                                        🔍 Perbesar Foto
                                    </span>
                                </div>
                            </button>

                            {examples.length > 1 && (
                                <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-5">
                                    {examples.map((ex, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setActiveImgIdx(idx)}
                                            className={`aspect-[16/10] overflow-hidden rounded-xl border-2 transition-all ${
                                                idx === activeImgIdx
                                                    ? 'border-champagne ring-2 ring-champagne/30'
                                                    : 'border-charcoal/15 opacity-70 hover:opacity-100'
                                            }`}
                                        >
                                            <img
                                                src={optimizeImage(ex.url, 320, 70)}
                                                alt={ex.label || `Foto ${idx + 1}`}
                                                className="h-full w-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* price */}
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-champagne/30 bg-champagne/10 px-4 py-3">
                        <span className="text-xs font-semibold text-charcoal/70">Estimasi Harga</span>
                        <span className="font-mono text-2xl font-bold text-navy">
                            {item.price}
                        </span>
                    </div>

                    {/* bullets */}
                    {item.bullets?.length > 0 && (
                        <div className="mb-5">
                            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                                Yang Anda dapatkan di paket ini:
                            </p>
                            <ul className="space-y-2">
                                {item.bullets.map((b, i) => (
                                    <li key={i} className="flex items-start gap-2.5 text-sm text-charcoal/85">
                                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne/25 text-[11px] font-bold text-champagne-dark">
                                            ✓
                                        </span>
                                        <span>{b}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* best for */}
                    {item.bestFor && (
                        <div className="mb-5 rounded-xl border border-charcoal/10 bg-ivory-dark/45 p-3.5">
                            <p className="text-xs text-charcoal/75">
                                <span className="font-semibold text-navy">Cocok untuk:</span>{' '}
                                {item.bestFor}
                            </p>
                        </div>
                    )}

                    {/* CTA */}
                    <MagneticButton
                        href={waOrderUrl(cat, item)}
                        target="_blank"
                        className="w-full bg-champagne px-5 py-3.5 text-center text-sm font-semibold text-navy hover:bg-champagne-light"
                    >
                        Pesan / Tanya Paket Ini via WhatsApp
                    </MagneticButton>

                    <p className="mt-3 text-center text-xs text-charcoal/55">
                        ✓ Tanya-tanya dulu 100% gratis, belum langsung bayar · WA Admin: {SITE_CONFIG.waNumber}
                    </p>
                </div>
            </div>

            {zoomOpen && activeExample && (
                <ImageLightbox
                    src={activeExample.url}
                    alt={activeExample.label || item.package}
                    caption={`${item.package} — ${activeExample.label || cat.name}`}
                    onClose={() => setZoomOpen(false)}
                />
            )}
        </>,
        document.body
    );
}

/* ---------- Uniform aligned service card with Animated Icon ---------- */
function CatalogCard({ item, cat, index, onOpen }) {
    return (
        <Reveal delay={index * 30}>
            <button
                type="button"
                onClick={() => onOpen(item)}
                className="card-interactive group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory text-left shadow-sm hover:border-champagne/70 hover:shadow-[0_16px_40px_-14px_rgba(198,167,110,0.4)]"
            >
                {/* Interactive Animated Icon Header */}
                <AnimatedServiceIcon
                    name={item.package}
                    categoryId={cat.id}
                    badgeLabel={cat.name}
                    badges={item.badges}
                    compact
                />

                {/* Body */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="mb-1.5 font-display text-base font-bold text-navy line-clamp-1">
                        {item.package}
                    </h3>

                    <p className="mb-3 min-h-[2.5rem] line-clamp-2 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
                        {item.bullets?.length > 0
                            ? item.bullets.join(' · ')
                            : 'Klik kartu ini untuk lihat penjelasan lengkap & tanya admin.'}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-charcoal/10 pt-3">
                        <p className="font-mono text-sm font-bold text-champagne-dark">
                            {item.price}
                        </p>
                        <span className="shrink-0 text-xs font-semibold text-navy transition-all group-hover:translate-x-1 group-hover:text-champagne-dark">
                            Lihat Detail &amp; Contoh →
                        </span>
                    </div>
                </div>
            </button>
        </Reveal>
    );
}

/* ---------- Expandable FAQ Accordion (clear answers for laypeople) ---------- */
function FaqAccordion() {
    const [openIdx, setOpenIdx] = useState(0);

    return (
        <div className="mt-12">
            <div className="mb-5">
                <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne-dark">
                    Pertanyaan yang Sering Ditanyakan
                </p>
                <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                    Masih Ragu? Baca Penjelasan Singkat Ini
                </h2>
            </div>
            <div className="space-y-3">
                {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openIdx === idx;
                    return (
                        <div
                            key={idx}
                            className={`overflow-hidden rounded-2xl border transition-colors ${
                                isOpen
                                    ? 'border-champagne/60 bg-ivory shadow-sm'
                                    : 'border-charcoal/15 bg-ivory hover:border-champagne/40'
                            }`}
                        >
                            <button
                                type="button"
                                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                                aria-expanded={isOpen}
                            >
                                <span className="text-sm font-semibold text-navy sm:text-base">
                                    {idx + 1}. {item.q}
                                </span>
                                <span
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-champagne/15 text-sm font-bold text-champagne-dark transition-transform duration-200 ${
                                        isOpen ? 'rotate-45' : ''
                                    }`}
                                >
                                    +
                                </span>
                            </button>
                            {isOpen && (
                                <div className="border-t border-charcoal/10 px-5 pb-4 pt-3 text-sm leading-relaxed text-charcoal/80">
                                    {item.a}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

/* ---------- discounts section ---------- */
function DiscountsSection({ discounts }) {
    if (!discounts?.items?.length) return null;
    return (
        <Reveal>
            <div className="mt-10 rounded-3xl border border-champagne/35 bg-champagne/10 p-5 sm:p-6">
                <h3 className="mb-4 font-display text-lg font-bold text-navy">
                    🎁 {discounts.title || 'Diskon & Cara Pembayaran'}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                    {discounts.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne/35 text-[10px] font-bold text-navy">
                                ✓
                            </span>
                            <p className="text-sm text-charcoal/85">{item}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Reveal>
    );
}

/* ---------- custom request section ---------- */
function CustomRequestSection() {
    return (
        <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-champagne/30 bg-gradient-to-br from-navy via-navy to-navy-dark p-6 sm:p-8 md:p-10">
                <div className="hero-grid absolute inset-0 opacity-20" />
                <div className="relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="max-w-2xl">
                        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne/85">
                            Butuh Bantuan Memilih?
                        </p>
                        <h2 className="mb-3 font-display text-2xl font-bold text-ivory sm:text-3xl">
                            Tidak Menemukan Layanan yang Dicari atau Bingung Pilih Paket?
                        </h2>
                        <p className="text-sm leading-relaxed text-ivory/75 sm:text-base">
                            Tenang saja! Langsung chat admin kami di WhatsApp dan ceritakan apa
                            yang Anda butuhkan. Kami bantu carikan solusi paling hemat dan
                            sesuai jadwal Anda — konsultasi gratis!
                        </p>
                    </div>

                    <div className="w-full shrink-0 md:w-auto">
                        <MagneticButton
                            href={waCustomRequestUrl()}
                            target="_blank"
                            className="w-full bg-champagne px-7 py-3.5 text-sm font-semibold text-navy shadow-lg shadow-champagne/20 hover:bg-champagne-light md:w-auto"
                        >
                            <span>Chat Admin Gratis via WhatsApp</span>
                        </MagneticButton>
                        <p className="mt-2.5 text-center font-mono text-[11px] text-ivory/55">
                            WA Admin: {SITE_CONFIG.waNumber}
                        </p>
                    </div>
                </div>
            </div>
        </Reveal>
    );
}

export default function Katalog({ katalog, category: initialCategory }) {
    const categories = Object.values(katalog?.categories || {});
    const [activeId, setActiveId] = useState(
        () => categories.find((c) => c.id === initialCategory)?.id || categories[0]?.id || ''
    );
    const [modalItem, setModalItem] = useState(null);

    const activeCat = categories.find((c) => c.id === activeId) || categories[0];

    const handleSelectCategory = (catId) => {
        setActiveId(catId);
        const url = new URL(window.location.href);
        url.searchParams.set('category', catId);
        window.history.replaceState({}, '', url.toString());
    };

    return (
        <Layout>
            {/* Header + Panduan 3 Langkah Singkat */}
            <section className="relative overflow-hidden bg-navy-dark py-12 sm:py-16">
                <div className="hero-grid absolute inset-0 opacity-25" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <p className="animate-hero-1 mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne/85">
                        Daftar Layanan &amp; Harga Transparan
                    </p>
                    <h1 className="animate-hero-2 mb-3 font-display text-3xl font-extrabold tracking-tight text-ivory sm:text-4xl md:text-5xl">
                        {katalog?.title || 'Katalog Layanan & Harga'}
                    </h1>
                    <p className="animate-hero-3 max-w-2xl text-sm text-ivory/75 sm:text-base">
                        {katalog?.subtitle}
                    </p>

                    {/* Panduan cara pakai halaman katalog untuk orang awam */}
                    <div className="animate-hero-4 mt-6 grid grid-cols-1 gap-2.5 rounded-2xl border border-champagne/25 bg-navy/90 p-3.5 text-xs text-ivory/85 sm:grid-cols-3 sm:gap-4 sm:p-4">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champagne font-mono text-xs font-bold text-navy">
                                1
                            </span>
                            <span>Pilih kategori layanan di bawah</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champagne font-mono text-xs font-bold text-navy">
                                2
                            </span>
                            <span>Klik kartu paket untuk lihat detail &amp; contoh</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champagne font-mono text-xs font-bold text-navy">
                                3
                            </span>
                            <span>Klik Pesan via WhatsApp (tanya dulu gratis)</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category tabs — sticky below h-16 navbar */}
            <section className="sticky top-16 z-40 border-b border-charcoal/10 bg-ivory">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="no-scrollbar flex gap-2 overflow-x-auto py-3.5">
                        {categories.map((cat) => {
                            const isActive = cat.id === activeId;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => handleSelectCategory(cat.id)}
                                    className={`btn-pill shrink-0 rounded-full px-4 py-2 text-xs font-semibold sm:px-5 sm:py-2.5 sm:text-sm ${
                                        isActive
                                            ? 'bg-navy text-champagne shadow-md'
                                            : 'bg-ivory-dark/70 text-charcoal/80 hover:bg-ivory-dark'
                                    }`}
                                >
                                    {CATEGORY_ICONS[cat.id]} {cat.name}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Card grid */}
            <section className="py-8 sm:py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {activeCat?.sections &&
                        Object.entries(activeCat.sections).map(([sectionName, items]) => (
                            <div key={sectionName} className="mb-10 last:mb-0">
                                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-champagne/40 pb-2.5">
                                    <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                                        {sectionName}
                                    </h2>
                                    <span className="text-xs text-charcoal/55">
                                        Klik salah satu kartu untuk lihat detail
                                    </span>
                                </div>
                                <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                    {items.map((item, i) => (
                                        <CatalogCard
                                            key={`${activeCat.id}-${sectionName}-${i}`}
                                            item={item}
                                            cat={activeCat}
                                            index={i}
                                            onOpen={setModalItem}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}

                    {activeCat?.note && (
                        <div className="mt-6 rounded-2xl border border-champagne/30 bg-champagne/10 p-4">
                            <p className="text-sm text-charcoal/85">
                                <span className="font-semibold text-champagne-dark">Catatan: </span>
                                {activeCat.note}
                            </p>
                        </div>
                    )}

                    <DiscountsSection discounts={katalog?.discounts} />

                    <FaqAccordion />

                    <div className="mt-12">
                        <CustomRequestSection />
                    </div>
                </div>
            </section>

            {modalItem && (
                <Modal
                    item={modalItem}
                    cat={activeCat}
                    onClose={() => setModalItem(null)}
                />
            )}
        </Layout>
    );
}
