import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import ImageLightbox from '../Components/ImageLightbox';
import {
    FALLBACK_IMAGE,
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
        `Halo Vezta Studio, saya ingin memesan layanan ${cat?.name || ''} yang saya pilih di website:`,
        '',
        `*${item.package}* (${item.price || 'Harga sesuai kesepakatan'})`,
        features,
        '',
        'Apakah slotnya masih tersedia dan bisa kita lanjutkan? Terima kasih!',
    ];
    return buildWaUrl(lines.join('\n'));
}

/* Link WhatsApp untuk Custom Request — layanan di luar katalog */
function waCustomRequestUrl() {
    const message = [
        'Halo Vezta Studio! 👋',
        '',
        'Saya ingin menanyakan layanan custom yang belum tersedia di katalog.',
        '',
        'Nama layanan:',
        'Deskripsi kebutuhan:',
        '',
        'Mohon informasi mengenai ketersediaan layanan, estimasi harga, dan waktu pengerjaan.',
        '',
        'Terima kasih!',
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
            : 'Video Custom — tanpa layanan tambahan';

        const waText = [
            'Halo Vezta Studio, saya ingin memesan Video Custom:',
            '',
            `Durasi: ${duration} menit`,
            detailStr,
            total > 0 ? `Estimasi total: ${formatRupiah(total)}` : null,
            '',
            'Mohon info cara pembayaran & jadwal pengerjaannya. Terima kasih!',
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
                        className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-dark text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                        aria-label="Tutup"
                    >
                        ✕
                    </button>

                    <div className="mb-4 flex items-start gap-3 pr-10">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-champagne/15 text-xl">
                            {CATEGORY_ICONS[cat.id]}
                        </div>
                        <div>
                            <h3 className="font-display text-xl font-bold text-navy sm:text-2xl">
                                {item.package}
                            </h3>
                            {item.badges?.length > 0 && (
                                <div className="mt-1 flex flex-wrap gap-1.5">
                                    {item.badges.map((b, i) => (
                                        <span
                                            key={i}
                                            className="rounded-full bg-champagne/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-champagne-dark"
                                        >
                                            {b}
                                        </span>
                                    ))}
                                </div>
                            )}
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
                                src={examples[0].url}
                                alt={examples[0].label || item.package}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = FALLBACK_IMAGE;
                                }}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-transparent to-transparent" />
                            <span className="absolute bottom-3 right-3 rounded-full bg-navy/90 px-3 py-1 font-mono text-[11px] text-ivory transition-colors group-hover:bg-champagne group-hover:text-navy">
                                🔍 Klik untuk perbesar
                            </span>
                        </button>
                    )}

                    {item.addonDesc && (
                        <p className="mb-5 text-sm italic text-charcoal/65">{item.addonDesc}</p>
                    )}

                    {/* duration input */}
                    <div className="mb-6">
                        <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                            Durasi Video (Minimal, menit)
                        </label>
                        <div className="flex items-center gap-3">
                            <input
                                type="number"
                                min={1}
                                value={duration}
                                onChange={(e) => handleDurationChange(e.target.value)}
                                className="w-24 rounded-xl border border-champagne/40 bg-ivory-dark/20 px-3 py-2 text-center font-display text-lg font-bold text-navy outline-none transition-colors focus:border-champagne focus:ring-2 focus:ring-champagne/20"
                            />
                            <span className="font-mono text-xs text-charcoal/60">menit</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-charcoal/55">
                            Masukkan perkiraan durasi akhir video Anda. Layanan dengan tarif per menit akan menyesuaikan otomatis.
                        </p>
                    </div>

                    {/* addon services */}
                    <div className="mb-5">
                        <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                            Pilih Layanan
                        </p>
                        <div className="space-y-2.5">
                            {services.map((svc) => {
                                const sel = selections[svc.id];
                                const isEnabled = sel?.enabled;
                                const lineTotal = getLineTotal(svc);

                                return (
                                    <div
                                        key={svc.id}
                                        className={`rounded-2xl border p-4 transition-colors ${
                                            isEnabled
                                                ? 'border-champagne/50 bg-champagne/5 shadow-sm'
                                                : 'border-charcoal/10 bg-ivory-dark/20'
                                        }`}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex min-w-0 flex-1 items-start gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggle(svc.id)}
                                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                                                        isEnabled
                                                            ? 'border-champagne bg-champagne text-navy'
                                                            : 'border-charcoal/25 bg-ivory'
                                                    }`}
                                                    aria-label={`Pilih ${svc.name}`}
                                                >
                                                    {isEnabled && <span className="text-[10px] font-bold">✓</span>}
                                                </button>

                                                <div className="min-w-0 flex-1">
                                                    <p className={`text-sm font-semibold ${isEnabled ? 'text-navy' : 'text-charcoal/65'}`}>
                                                        {svc.name}
                                                    </p>
                                                    {svc.desc && (
                                                        <p className={`mt-1 text-xs leading-relaxed ${isEnabled ? 'text-charcoal/70' : 'text-charcoal/45'}`}>
                                                            {svc.desc}
                                                        </p>
                                                    )}
                                                    {svc.note && isEnabled && (
                                                        <p className="mt-1.5 text-[11px] font-semibold text-champagne-dark/80">
                                                            ⚠ {svc.note}
                                                        </p>
                                                    )}
                                                    <p className="mt-1.5 font-mono text-[11px] text-champagne-dark/80">
                                                        {formatSvcUnit(svc)}
                                                    </p>
                                                </div>
                                            </div>

                                            {svc.type === 'per_revisi' && isEnabled && (
                                                <div className="flex items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRevisiChange(svc.id, sel.qty - 1)}
                                                        disabled={sel.qty <= 0}
                                                        className={`flex h-7 w-7 items-center justify-center rounded-full border text-sm font-bold transition-colors ${
                                                            sel.qty > 0
                                                                ? 'border-champagne/40 text-navy hover:bg-champagne/10'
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
                                                        className="flex h-7 w-7 items-center justify-center rounded-full border border-champagne/40 text-sm font-bold text-navy transition-colors hover:bg-champagne/10"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            )}
                                        </div>

                                        {isEnabled && (
                                            <p className="mt-2 text-right font-mono text-xs font-bold text-champagne-dark">
                                                {formatRupiah(lineTotal)}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* summary */}
                    <div className="mb-5 rounded-2xl border border-charcoal/15 bg-ivory-dark/30 p-4">
                        <div className="flex items-center justify-between gap-2">
                            <div>
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/45">
                                    Ringkasan
                                </p>
                                <p className="text-xs text-charcoal/65">
                                    {enabledCount} dari {services.length} layanan dipilih
                                    {duration > 1 && <span className="ml-1">· Durasi {duration} mnt</span>}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/45">
                                    Total
                                </p>
                                <p className="font-display text-2xl font-extrabold text-champagne-dark">
                                    {enabledCount > 0 ? formatRupiah(total) : 'Rp 0'}
                                </p>
                            </div>
                        </div>

                        {enabledCount > 0 && (
                            <div className="mt-3 border-t border-charcoal/10 pt-3">
                                {services
                                    .filter((svc) => selections[svc.id]?.enabled)
                                    .map((svc) => {
                                        const sel = selections[svc.id];
                                        let label = svc.name;
                                        const amt = getLineTotal(svc);
                                        if (svc.type === 'per_min') label += ` × ${duration} mnt`;
                                        else if (svc.type === 'per_revisi') label += ` × ${sel.qty} rev`;
                                        return (
                                            <p key={svc.id} className="flex justify-between gap-2 py-0.5 font-mono text-[11px] text-charcoal/55">
                                                <span className="truncate">{label}</span>
                                                <span className="shrink-0 text-navy">{formatRupiah(amt)}</span>
                                            </p>
                                        );
                                    })}
                            </div>
                        )}
                    </div>

                    {item.bestFor && (
                        <div className="mb-5 rounded-xl border border-champagne/30 bg-champagne/10 p-3">
                            <p className="text-xs italic text-charcoal/65">
                                <span className="font-semibold not-italic text-champagne-dark">Cocok untuk:</span>{' '}
                                {item.bestFor}
                            </p>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={handleSubmit}
                        className={`btn-animated w-full rounded-full px-5 py-3.5 text-center text-sm font-semibold ${
                            enabledCount > 0
                                ? 'bg-champagne text-navy shadow-lg shadow-champagne/20 hover:bg-champagne-light'
                                : 'bg-champagne/55 text-navy/80 hover:bg-champagne/75'
                        }`}
                    >
                        Pesan Video Custom {enabledCount > 0 ? `— ${formatRupiah(total)}` : ''}
                    </button>

                    <p className="mt-3 text-center font-mono text-[11px] text-charcoal/45">
                        Pesanan dikirim via WhatsApp Admin ({SITE_CONFIG.waNumber})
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

/* ---------- Service Detail Modal (with enlarged clickable photo frame) ---------- */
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
                        className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-dark text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                        aria-label="Tutup"
                    >
                        ✕
                    </button>

                    {/* header */}
                    <div className="mb-4 flex items-start gap-3.5 pr-10">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-champagne/15 text-xl">
                            {CATEGORY_ICONS[cat.id] || '•'}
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
                                            className="rounded-full bg-champagne/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-champagne-dark"
                                        >
                                            {b}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Enlarged clickable service detail photo frame */}
                    {activeExample && (
                        <div className="mb-5">
                            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                                Preview Layanan · Klik Foto untuk Memperdetail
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
                                                src={ex.url}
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
                    <p className="mb-4 font-mono text-2xl font-bold text-champagne-dark">
                        {item.price}
                    </p>

                    {/* bullets */}
                    {item.bullets?.length > 0 && (
                        <ul className="mb-5 space-y-2">
                            {item.bullets.map((b, i) => (
                                <li key={i} className="flex items-start gap-2.5 text-sm text-charcoal/85">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-dark" />
                                    <span>{b}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* best for */}
                    {item.bestFor && (
                        <div className="mb-5 rounded-xl border border-champagne/30 bg-champagne/10 p-3.5">
                            <p className="text-xs italic text-charcoal/70">
                                <span className="font-semibold not-italic text-champagne-dark">
                                    Cocok untuk:
                                </span>{' '}
                                {item.bestFor}
                            </p>
                        </div>
                    )}

                    {/* CTA */}
                    <MagneticButton
                        href={waOrderUrl(cat, item)}
                        target="_blank"
                        className="w-full bg-champagne px-5 py-3.5 text-center text-sm font-semibold text-navy transition-colors hover:bg-champagne-light"
                    >
                        Pesan Paket Ini via WhatsApp
                    </MagneticButton>

                    <p className="mt-3 text-center font-mono text-[11px] text-charcoal/45">
                        Langsung terhubung ke WhatsApp Admin ({SITE_CONFIG.waNumber})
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

/* ---------- Uniform aligned card for grid ---------- */
function CatalogCard({ item, cat, index, onOpen }) {
    const examples = getServiceExamples(item, cat.id);
    const primaryExample = examples[0];

    return (
        <Reveal delay={index * 40}>
            <button
                type="button"
                onClick={() => onOpen(item)}
                className="card-interactive group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory text-left shadow-sm hover:border-champagne/60 hover:shadow-[0_16px_40px_-14px_rgba(198,167,110,0.38)]"
            >
                {/* Uniform aspect-[16/10] image header */}
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-navy">
                    <img
                        src={optimizeImage(primaryExample?.url || FALLBACK_IMAGE, 480, 70)}
                        alt={primaryExample?.label || item.package}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                    {(primaryExample?.label || item.badges?.length > 0) && (
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
                            <div className="flex flex-wrap gap-1">
                                {item.badges?.map((b, i) => (
                                    <span
                                        key={i}
                                        className="rounded-full bg-champagne px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-navy"
                                    >
                                        {b}
                                    </span>
                                ))}
                            </div>
                            {primaryExample?.label && (
                                <span className="truncate rounded-full bg-navy/85 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wide text-ivory/95">
                                    {primaryExample.label}
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="mb-1.5 font-display text-base font-bold text-navy line-clamp-1">
                        {item.package}
                    </h3>

                    <p className="mb-3 min-h-[2.5rem] line-clamp-2 text-xs leading-relaxed text-charcoal/70 sm:text-sm">
                        {item.bullets?.length > 0
                            ? item.bullets.join(' · ')
                            : 'Klik untuk melihat detail layanan & konsultasi via WhatsApp.'}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-charcoal/10 pt-3">
                        <p className="font-mono text-sm font-bold text-champagne-dark">
                            {item.price}
                        </p>
                        <span className="shrink-0 text-xs font-semibold text-charcoal/55 transition-all group-hover:translate-x-1 group-hover:text-champagne-dark">
                            Detail →
                        </span>
                    </div>
                </div>
            </button>
        </Reveal>
    );
}

/* ---------- discounts section ---------- */
function DiscountsSection({ discounts }) {
    if (!discounts?.items?.length) return null;
    return (
        <Reveal>
            <div className="mt-10 rounded-3xl border border-champagne/30 bg-champagne/10 p-5 sm:p-6">
                <h3 className="mb-4 font-display text-lg font-bold text-navy">
                    {discounts.title || 'Diskon & Pembayaran'}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                    {discounts.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne/30 text-[10px] font-bold text-champagne-dark">
                                ✓
                            </span>
                            <p className="text-sm text-charcoal/80">{item}</p>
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
                        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
                            Custom Request
                        </p>
                        <h2 className="mb-3 font-display text-2xl font-bold text-ivory sm:text-3xl">
                            Tidak Menemukan Layanan yang Anda Cari?
                        </h2>
                        <p className="mb-2 text-sm leading-relaxed text-ivory/75 sm:text-base">
                            Jika Anda memiliki permintaan khusus atau membutuhkan layanan di luar katalog, jangan ragu untuk menghubungi tim Vezta Studio.
                        </p>
                        <p className="text-sm leading-relaxed text-ivory/60">
                            Konsultasikan kebutuhan Anda melalui WhatsApp untuk cek ketersediaan, estimasi harga, dan jadwal pengerjaan.
                        </p>
                    </div>

                    <div className="w-full shrink-0 md:w-auto">
                        <MagneticButton
                            href={waCustomRequestUrl()}
                            target="_blank"
                            className="w-full bg-champagne px-7 py-3.5 text-sm font-semibold text-navy shadow-lg shadow-champagne/20 transition-colors hover:bg-champagne-light md:w-auto"
                        >
                            <span className="flex items-center justify-center gap-2">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                </svg>
                                <span>Tanyakan Layanan via WhatsApp</span>
                            </span>
                        </MagneticButton>
                        <p className="mt-2.5 text-center font-mono text-[11px] text-ivory/45">
                            Respon cepat · Konsultasi gratis
                        </p>
                    </div>
                </div>
            </div>
        </Reveal>
    );
}

/* ---------- contact section ---------- */
function ContactSection() {
    return (
        <section className="bg-navy-dark py-12">
            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                <h2 className="mb-3 font-display text-2xl font-bold text-ivory sm:text-3xl">
                    Hubungi Kami
                </h2>
                <p className="mb-6 text-sm text-ivory/65">
                    Konsultasi gratis — kami bantu pilih paket yang sesuai kebutuhan &amp; budget Anda.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                    <MagneticButton
                        href={buildWaUrl('Halo Vezta Studio, saya ingin konsultasi layanan di katalog.')}
                        target="_blank"
                        className="bg-champagne px-6 py-3 text-sm font-semibold text-navy hover:bg-champagne-light"
                    >
                        WhatsApp: {SITE_CONFIG.waNumber}
                    </MagneticButton>
                    <MagneticButton
                        href={SITE_CONFIG.instagramUrl}
                        target="_blank"
                        className="border border-champagne/40 px-6 py-3 text-sm font-semibold text-ivory hover:bg-champagne/10"
                    >
                        {SITE_CONFIG.instagram}
                    </MagneticButton>
                </div>
            </div>
        </section>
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
        // Update URL instantly without server round-trip so switching tabs is 0ms
        const url = new URL(window.location.href);
        url.searchParams.set('category', catId);
        window.history.replaceState({}, '', url.toString());
    };

    return (
        <Layout>
            {/* Header */}
            <section className="relative overflow-hidden bg-navy-dark py-14 sm:py-16 md:py-20">
                <div className="hero-grid absolute inset-0 opacity-25" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <p className="animate-hero-1 mb-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Katalog
                    </p>
                    <h1 className="animate-hero-2 mb-4 font-display text-3xl font-extrabold tracking-tight text-ivory sm:text-4xl md:text-5xl">
                        {katalog?.title || 'Katalog Layanan & Harga'}
                    </h1>
                    <p className="animate-hero-3 max-w-2xl text-sm text-ivory/70 sm:text-base md:text-lg">
                        {katalog?.subtitle}
                    </p>

                    <div className="animate-hero-4 mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                        <a
                            href={buildWaUrl('Halo Vezta Studio, saya ingin konsultasi layanan di katalog.')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-animated inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-2 text-xs font-semibold text-champagne hover:bg-champagne hover:text-navy"
                        >
                            📞 WhatsApp {SITE_CONFIG.waNumber}
                        </a>
                        <a
                            href={SITE_CONFIG.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-animated inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-2 text-xs font-semibold text-champagne hover:bg-champagne hover:text-navy"
                        >
                            📷 {SITE_CONFIG.instagram}
                        </a>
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
                                            : 'bg-ivory-dark/60 text-charcoal/75 hover:bg-ivory-dark'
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
            <section className="py-8 sm:py-12 md:py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {activeCat?.sections &&
                        Object.entries(activeCat.sections).map(([sectionName, items]) => (
                            <div key={sectionName} className="mb-10 last:mb-0">
                                <h2 className="mb-5 border-b-2 border-champagne/40 pb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne-dark">
                                    {sectionName}
                                </h2>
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
                            <p className="text-sm text-charcoal/80">
                                <span className="font-semibold text-champagne-dark">Catatan: </span>
                                {activeCat.note}
                            </p>
                        </div>
                    )}

                    <DiscountsSection discounts={katalog?.discounts} />

                    {Array.isArray(katalog?.faq) && katalog.faq.length > 0 && (
                        <div className="mt-10">
                            <h2 className="mb-4 font-display text-xl font-bold text-navy">
                                FAQ
                            </h2>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {katalog.faq.map((q, i) => (
                                    <Reveal key={i} delay={i * 40}>
                                        <div className="h-full rounded-2xl border border-charcoal/15 bg-ivory p-4 text-sm">
                                            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-champagne-dark">
                                                Q{i + 1}.
                                            </span>
                                            <p className="mt-1.5 font-semibold text-navy">{q}</p>
                                            <p className="mt-1 text-xs text-charcoal/60">
                                                Hubungi kami via WhatsApp untuk detail &amp; jawaban.
                                            </p>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-12">
                        <CustomRequestSection />
                    </div>
                </div>
            </section>

            <ContactSection />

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
