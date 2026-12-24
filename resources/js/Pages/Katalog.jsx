import React, { useState } from 'react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import { Link, router } from '@inertiajs/react';

const CATEGORY_ICONS = {
    video: '🎬',
    website: '💻',
    desain: '🎨',
    sewa: '📷',
    dokumen: '📄',
};

const formatRupiah = (v) => 'Rp ' + Number(v).toLocaleString('id-ID');

/* Bangun link WhatsApp berisi ringkasan paket yang dipilih */
function waOrderUrl(cat, item, waNumber) {
    const number = (waNumber || '089620073008').replace(/^0/, '');
    const features = item.bullets?.length
        ? item.bullets.map((f) => `• ${f}`).join('\n')
        : '• (tidak ada fitur detail)';
    const lines = [
        'Halo, saya ingin memesan jasa pembuatan video seperti yang saya pilih di website:',
        '',
        `*${item.package}* (${item.price || 'Harga sesuai kesepakatan'})`,
        features,
        '',
        'Apakah slotnya masih tersedia dan bisa kita lanjutkan? Terima kasih!',
    ];
    return `https://wa.me/62${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/* Link WhatsApp untuk Custom Request — layanan di luar katalog */
function waCustomRequestUrl(waNumber) {
    const number = (waNumber || '089620073008').replace(/^0/, '');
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
    return `https://wa.me/62${number}?text=${encodeURIComponent(message)}`;
}

/* ---------- Video Custom addon configurator modal ---------- */
function VideoCustomModal({ item, cat, waNumber, onClose }) {
    const services = item.addonServices || [];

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
        const qty = Math.max(0, parseInt(val) || 0);
        setSelections((prev) => ({ ...prev, [id]: { ...prev[id], qty } }));
    };

    const handleDurationChange = (val) => {
        const d = Math.max(1, parseInt(val) || 1);
        setDuration(d);
    };

    const formatSvcUnit = (svc) => {
        if (svc.type === 'per_min') {
            return `${formatRupiah(getEffectivePrice(svc))} / menit`;
        }
        if (svc.type === 'per_revisi') {
            return `${formatRupiah(svc.price)} / revisi`;
        }
        if (svc.type === 'dynamic') {
            const threshold = svc.priceThreshold || 5;
            const highPrice = svc.priceHigh ?? svc.price * 2;
            const low = formatRupiah(svc.price);
            const high = formatRupiah(highPrice);
            return `≤ ${threshold} mnt: ${low} · > ${threshold} mnt: ${high}`;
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
        const url = `https://wa.me/62${(waNumber || '089620073008').replace(/^0/, '')}?text=${encodeURIComponent(waText.join('\n'))}`;
        window.open(url, '_blank');
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-charcoal/20 bg-ivory p-6 shadow-2xl md:p-8"
                onClick={(e) => e.stopPropagation()}
            >
                {/* close */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-dark text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                    aria-label="Tutup"
                >
                    ✕
                </button>

                {/* header */}
                <div className="mb-5 flex items-start gap-4 pr-8">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-champagne/15 text-2xl">
                        {CATEGORY_ICONS[cat.id]}
                    </div>
                    <div>
                        <h3 className="font-display text-lg font-bold text-navy md:text-xl">
                            {item.package}
                        </h3>
                        {item.badges?.length > 0 && (
                            <div className="mt-1 flex flex-wrap gap-1.5">
                                {item.badges.map((b, i) => (
                                    <span
                                        key={i}
                                        className="rounded-full bg-champagne/20 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-champagne-dark"
                                    >
                                        {b}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* description */}
                {item.addonDesc && (
                    <p className="mb-5 text-sm italic text-charcoal/60">{item.addonDesc}</p>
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
                            className="w-20 rounded-xl border border-champagne/40 bg-ivory-dark/20 px-3 py-2 text-center font-display text-lg font-bold text-navy outline-none transition-colors focus:border-champagne focus:ring-2 focus:ring-champagne/20"
                        />
                        <span className="font-mono text-xs text-charcoal/50">menit</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-charcoal/50">
                        Masukkan total perkiraan durasi akhir video Anda.
                        Layanan dengan tarif per menit di bawah ini akan
                        otomatis menyesuaikan dengan durasi yang Anda pilih.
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
                                    className={`rounded-2xl border p-4 transition-all ${
                                        isEnabled
                                            ? 'border-champagne/50 bg-champagne/5 shadow-sm'
                                            : 'border-charcoal/10 bg-ivory-dark/20'
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex flex-1 items-start gap-3 min-w-0">
                                            {/* toggle */}
                                            <button
                                                onClick={() => handleToggle(svc.id)}
                                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                                                    isEnabled
                                                        ? 'border-champagne bg-champagne text-navy'
                                                        : 'border-charcoal/25 bg-ivory'
                                                }`}
                                                aria-label={`Pilih ${svc.name}`}
                                            >
                                                {isEnabled && (
                                                    <span className="text-[10px] font-bold">✓</span>
                                                )}
                                            </button>

                                            <div className="flex-1 min-w-0">
                                                <p className={`text-sm font-semibold ${
                                                    isEnabled ? 'text-navy' : 'text-charcoal/60'
                                                }`}>
                                                    {svc.name}
                                                </p>
                                                {svc.desc && (
                                                    <p className={`mt-1 text-xs leading-relaxed ${
                                                        isEnabled ? 'text-charcoal/70' : 'text-charcoal/40'
                                                    }`}>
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

                                        {/* revisi qty +/- input */}
                                        {svc.type === 'per_revisi' && isEnabled && (
                                            <div className="flex items-center gap-1.5">
                                                <button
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
                                                    onClick={() => handleRevisiChange(svc.id, sel.qty + 1)}
                                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-champagne/40 text-sm font-bold text-navy transition-colors hover:bg-champagne/10"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* line total */}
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
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/40">
                                Ringkasan
                            </p>
                            <p className="text-xs text-charcoal/60">
                                {enabledCount} dari {services.length} layanan dipilih
                                {duration > 1 && <span className="ml-1">· Durasi {duration} mnt</span>}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/40">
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
                                    if (svc.type === 'per_min') {
                                        label += ` × ${duration} mnt`;
                                    } else if (svc.type === 'per_revisi') {
                                        label += ` × ${sel.qty} rev`;
                                    }
                                    return (
                                        <p key={svc.id} className="flex justify-between py-0.5 font-mono text-[11px] text-charcoal/50">
                                            <span>{label}</span>
                                            <span className="text-navy">{formatRupiah(amt)}</span>
                                        </p>
                                    );
                                })}
                        </div>
                    )}
                </div>

                {/* bestFor */}
                {item.bestFor && (
                    <div className="mb-5 rounded-xl border border-champagne/30 bg-champagne/10 p-3">
                        <p className="text-xs italic text-charcoal/60">
                            <span className="font-semibold not-italic text-champagne-dark">
                                Cocok untuk:
                            </span>{' '}
                            {item.bestFor}
                        </p>
                    </div>
                )}

                {/* CTA */}
                <button
                    onClick={handleSubmit}
                    className={`w-full rounded-full px-5 py-3.5 text-center text-sm font-semibold transition-colors ${
                        enabledCount > 0
                            ? 'bg-champagne text-navy hover:bg-champagne-light'
                            : 'bg-champagne/50 text-navy/70'
                    }`}
                >
                    Pesan Video Custom {enabledCount > 0 ? `— ${formatRupiah(total)}` : ''}
                </button>

                <p className="mt-3 text-center font-mono text-[11px] text-charcoal/40">
                    Pesanan dikirim via WhatsApp untuk konfirmasi
                </p>
            </div>
        </div>
    );
}

/* ---------- modal ---------- */
function Modal({ item, cat, waNumber, onClose }) {
    const isVideoCustom = item.addonServices?.length > 0;

    if (isVideoCustom) {
        return <VideoCustomModal item={item} cat={cat} waNumber={waNumber} onClose={onClose} />;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-charcoal/20 bg-ivory p-6 shadow-2xl md:p-8"
                onClick={(e) => e.stopPropagation()}
            >
                {/* close */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-dark text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                    aria-label="Tutup"
                >
                    ✕
                </button>

                {/* header */}
                <div className="mb-5 flex items-start gap-4 pr-8">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-champagne/15 text-2xl">
                        {CATEGORY_ICONS[cat.id] || '•'}
                    </div>
                    <div>
                        <h3 className="font-display text-lg font-bold text-navy md:text-xl">
                            {item.package}
                        </h3>
                        {item.badges?.length > 0 && (
                            <div className="mt-1 flex flex-wrap gap-1.5">
                                {item.badges.map((b, i) => (
                                    <span
                                        key={i}
                                        className="rounded-full bg-champagne/20 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-champagne-dark"
                                    >
                                        {b}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* price */}
                <p className="mb-4 font-mono text-2xl font-bold text-champagne-dark">
                    {item.price}
                </p>

                {/* example project thumbnail */}
                {item.examples?.length > 0 && (
                    <div className="mb-4">
                        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                            Contoh Proyek
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {item.examples.map((ex, i) => (
                                <a
                                    key={i}
                                    href={ex.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/thumbnail flex flex-col gap-1"
                                >
                                    <div className="h-28 w-28 overflow-hidden rounded-xl border border-charcoal/10 bg-ivory-dark">
                                        {ex.url ? (
                                            <img
                                                src={ex.url}
                                                alt={ex.label || ''}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover/thumbnail:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center text-3xl text-champagne/30">
                                                {CATEGORY_ICONS[cat.id] || '•'}
                                            </div>
                                        )}
                                    </div>
                                    {ex.label && (
                                        <span className="text-center text-[10px] text-charcoal/50">
                                            {ex.label}
                                        </span>
                                    )}
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                {/* bullets */}
                {item.bullets?.length > 0 && (
                    <ul className="mb-4 space-y-2">
                        {item.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-charcoal/80">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne/70" />
                                <span>{b}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {/* best for */}
                {item.bestFor && (
                    <div className="mb-4 rounded-xl border border-champagne/30 bg-champagne/10 p-3">
                        <p className="text-xs italic text-charcoal/60">
                            <span className="font-semibold not-italic text-champagne-dark">
                                Cocok untuk:
                            </span>{' '}
                            {item.bestFor}
                        </p>
                    </div>
                )}

                {/* CTA */}
                <MagneticButton
                    href={waOrderUrl(cat, item, waNumber)}
                    target="_blank"
                    className="w-full rounded-full px-5 py-3 text-center text-sm font-semibold bg-champagne text-navy hover:bg-champagne-light transition-colors"
                >
                    Pesan Paket Ini
                </MagneticButton>

                <p className="mt-3 text-center font-mono text-[11px] text-charcoal/40">
                    Pesan akan dibuka di WhatsApp
                </p>
            </div>
        </div>
    );
}

/* ---------- card for grid ---------- */
function CatalogCard({ item, cat, index, onOpen }) {
    const exampleUrl = item.examples?.[0]?.url;
    const exampleLabel = item.examples?.[0]?.label;

    return (
        <Reveal delay={index * 60}>
            <button
                onClick={() => onOpen(item)}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory text-left shadow-sm transition-all duration-300 hover:border-champagne/50 hover:shadow-[0_16px_48px_-12px_rgba(198,167,110,0.35)]"
                data-cursor="hover"
            >
                {/* full-width image header */}
                <div className="relative h-40 w-full overflow-hidden">
                    {exampleUrl ? (
                        <img
                            src={exampleUrl}
                            alt={exampleLabel || item.package}
                            className="h-full w-full object-cover"
                            loading="lazy"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-navy-dark">
                            <span className="text-4xl opacity-40">
                                {CATEGORY_ICONS[cat.id] || '•'}
                            </span>
                        </div>
                    )}
                    {/* dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/20 to-transparent" />
                    {/* label overlay */}
                    {(exampleLabel || item.badges?.length > 0) && (
                        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                            <div className="flex flex-wrap gap-1">
                                {item.badges?.map((b, i) => (
                                    <span
                                        key={i}
                                        className="rounded-full bg-champagne/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-navy"
                                    >
                                        {b}
                                    </span>
                                ))}
                            </div>
                            {exampleLabel && (
                                <span className="rounded-full bg-navy/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-ivory/80 backdrop-blur-sm">
                                    {exampleLabel}
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* body */}
                <div className="flex flex-1 flex-col p-5">
                    <h3 className="mb-2 font-display text-base font-semibold text-navy">
                        {item.package}
                    </h3>

                    {item.bullets?.length > 0 && (
                        <p className="mb-3 line-clamp-2 text-sm text-charcoal/70">
                            {item.bullets.join(' · ')}
                        </p>
                    )}

                    <div className="mt-auto flex items-center justify-between">
                        <p className="font-mono text-sm font-bold text-champagne-dark">
                            {item.price}
                        </p>
                        <span className="text-xs text-charcoal/40 transition-all group-hover:translate-x-1 group-hover:text-champagne-dark">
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
            <div className="mt-10 rounded-3xl border border-champagne/30 bg-champagne/10 p-6">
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
function CustomRequestSection({ waNumber }) {
    return (
        <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-champagne/30 bg-gradient-to-br from-navy via-navy to-navy-dark p-8 md:p-10">
                <div className="hero-grid absolute inset-0 opacity-25" />
                <div className="animate-float-blob pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-champagne/10 blur-3xl" />
                <div className="animate-float-blob-slow pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-navy-light/40 blur-3xl" />

                <div className="relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="max-w-2xl">
                        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
                            Custom Request
                        </p>
                        <h2 className="mb-4 font-display text-2xl font-bold text-ivory md:text-3xl">
                            Tidak Menemukan Layanan yang Anda Cari?
                        </h2>
                        <p className="mb-3 text-sm leading-relaxed text-ivory/70 md:text-base">
                            Tidak semua kebutuhan harus tersedia di katalog. Jika Anda memiliki
                            permintaan khusus atau membutuhkan layanan di luar daftar kami, jangan
                            ragu untuk menghubungi tim Vezta Studio.
                        </p>
                        <p className="text-sm leading-relaxed text-ivory/60">
                            Konsultasikan kebutuhan Anda melalui WhatsApp. Kami akan membantu
                            mengecek ketersediaan layanan, memberikan estimasi harga, dan
                            mendiskusikan solusi terbaik sesuai kebutuhan Anda.
                        </p>
                    </div>

                    <div className="w-full shrink-0 md:w-auto">
                        <MagneticButton
                            href={waCustomRequestUrl(waNumber)}
                            target="_blank"
                            className="inline-block w-full rounded-full bg-champagne px-7 py-3.5 text-sm font-semibold text-navy shadow-xl shadow-champagne/20 transition-colors hover:bg-champagne-light md:w-auto"
                        >
                            <span className="flex items-center justify-center gap-2">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                </svg>
                                <span className="whitespace-nowrap">Tanyakan Layanan via WhatsApp</span>
                            </span>
                        </MagneticButton>
                        <p className="mt-3 text-center font-mono text-[11px] text-ivory/40">
                            Respon cepat · Konsultasi gratis
                        </p>
                    </div>
                </div>
            </div>
        </Reveal>
    );
}

/* ---------- contact section ---------- */
function ContactSection({ katalog }) {
    if (!katalog?.waNumber && !katalog?.instagram) return null;
    return (
        <section className="bg-navy-dark py-12">
            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                <h2 className="mb-3 font-display text-2xl font-bold text-ivory md:text-3xl">
                    Hubungi Kami
                </h2>
                <p className="mb-6 text-sm text-ivory/60">
                    Konsultasi gratis — kami bantu pilih paket yang sesuai kebutuhan & budget Anda.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    {katalog.waNumber && (
                        <MagneticButton
                            href={`https://wa.me/62${katalog.waNumber.replace(/^0/, '')}`}
                            target="_blank"
                            className="rounded-full px-6 py-3 text-sm font-semibold bg-champagne text-navy hover:bg-champagne-light transition-colors"
                        >
                            WhatsApp: {katalog.waNumber}
                        </MagneticButton>
                    )}
                    {katalog.instagram && (
                        <MagneticButton
                            href={`https://instagram.com/${katalog.instagram.replace('@', '')}`}
                            target="_blank"
                            className="rounded-full border border-champagne/40 px-6 py-3 text-sm font-semibold text-ivory hover:bg-champagne/10 transition-colors"
                        >
                            {katalog.instagram}
                        </MagneticButton>
                    )}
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

    // Flatten all items from the active category for the card grid
    const allItems = activeCat?.sections
        ? Object.entries(activeCat.sections).flatMap(([section, items]) =>
              items.map((item) => ({ ...item, section: section })),
          )
        : [];

    return (
        <Layout>
            {/* Header */}
            <section className="relative overflow-hidden bg-navy-dark py-16 md:py-20">
                <div className="hero-grid absolute inset-0 opacity-30" />
                <div className="animate-float-blob pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Katalog
                    </p>
                    <h1 className="mb-4 font-display text-4xl font-extrabold tracking-tight text-ivory md:text-5xl">
                        {katalog?.title || 'Katalog Layanan & Harga'}
                    </h1>
                    <p className="max-w-2xl text-base text-ivory/60 md:text-lg">
                        {katalog?.subtitle}
                    </p>

                    {(katalog?.waNumber || katalog?.instagram) && (
                        <div className="mt-5 flex flex-wrap gap-3">
                            {katalog.waNumber && (
                                <a
                                    href={`https://wa.me/62${katalog.waNumber.replace(/^0/, '')}`}
                                    target="_blank"
                                    className="inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-2 text-xs font-semibold text-champagne transition-all hover:bg-champagne hover:text-navy"
                                >
                                    📞 WhatsApp {katalog.waNumber}
                                </a>
                            )}
                            {katalog.instagram && (
                                <a
                                    href={`https://instagram.com/${katalog.instagram.replace('@', '')}`}
                                    target="_blank"
                                    className="inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-2 text-xs font-semibold text-champagne transition-all hover:bg-champagne hover:text-navy"
                                >
                                    📷 {katalog.instagram}
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* Category tabs */}
            <section className="sticky top-0 z-40 border-b border-charcoal/10 bg-ivory-dark/50 backdrop-blur-xl md:bg-ivory/70">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex gap-2 overflow-x-auto py-4">
                        {categories.map((cat) => {
                            const isActive = cat.id === activeId;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => {
                                        setActiveId(cat.id);
                                        router.get(
                                            window.location.pathname,
                                            { category: cat.id },
                                            { replace: true, preserveScroll: true }
                                        );
                                    }}
                                    className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                                        isActive
                                            ? 'bg-navy text-champagne shadow-lg'
                                            : 'bg-ivory text-charcoal/70 hover:bg-ivory-dark/50'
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
            <section className="py-10 md:py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Group by section */}
                    {activeCat?.sections &&
                        Object.entries(activeCat.sections).map(([sectionName, items]) => (
                            <div key={sectionName} className="mb-10 last:mb-0">
                                <h2 className="mb-5 border-b-2 border-champagne/40 pb-3 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                    {sectionName}
                                </h2>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {items.map((item, i) => (
                                        <CatalogCard
                                            key={i}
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

                    {/* Discounts */}
                    <DiscountsSection discounts={katalog?.discounts} />

                    {/* FAQ */}
                    {Array.isArray(katalog?.faq) && katalog.faq.length > 0 && (
                        <div className="mt-10">
                            <h2 className="mb-4 font-display text-xl font-bold text-navy">
                                FAQ
                            </h2>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {katalog.faq.map((q, i) => (
                                    <Reveal key={i} delay={i * 50}>
                                        <div className="rounded-2xl border border-charcoal/15 bg-ivory p-4 text-sm">
                                            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-champagne-dark">
                                                Q{i + 1}.
                                            </span>
                                            <p className="mt-2 font-semibold text-navy">{q}</p>
                                            <p className="mt-1 text-xs text-charcoal/60">
                                                Hubungi kami via WhatsApp untuk detail & jawaban.
                                            </p>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Custom Request */}
                    <div className="mt-12">
                        <CustomRequestSection waNumber={katalog?.waNumber} />
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <ContactSection katalog={katalog} />

            {/* Modal */}
            {modalItem && (
                <Modal
                    item={modalItem}
                    cat={activeCat}
                    waNumber={katalog?.waNumber}
                    onClose={() => setModalItem(null)}
                />
            )}
        </Layout>
    );
}
