import React from 'react';
import { Link } from '@inertiajs/react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import EmblemField from '../Components/EmblemField';
import useTilt from '../Hooks/useTilt';

const formatRupiah = (value) => 'Rp ' + Number(value).toLocaleString('id-ID');

function StockBadge({ eq }) {
    if (!eq.is_active) {
        return (
            <span className="rounded-full bg-ivory-dark px-3 py-1 font-mono text-xs font-semibold text-charcoal/60">
                Nonaktif
            </span>
        );
    }
    if (eq.stock_available > 0) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 font-mono text-xs font-semibold text-green-700 ring-1 ring-green-200">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse-soft" />
                {eq.stock_available} / {eq.stock_total} tersedia
            </span>
        );
    }
    return (
        <span className="rounded-full bg-red-50 px-3 py-1 font-mono text-xs font-semibold text-red-600 ring-1 ring-red-200">
            Stok habis
        </span>
    );
}

function EquipmentCard({ eq, index }) {
    const { ref, onMove, onLeave } = useTilt(7);
    const available = eq.is_active && eq.stock_available > 0;

    return (
        <Reveal delay={index * 90}>
            <div
                ref={ref}
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                className={`group relative overflow-hidden rounded-2xl border bg-ivory shadow-sm transition-shadow duration-300 will-change-transform hover:shadow-[0_18px_50px_-15px_rgba(198,167,110,0.35)] ${
                    available
                        ? 'border-charcoal/15'
                        : 'border-charcoal/15 opacity-60'
                }`}
                data-cursor="hover"
            >
                {/* visual */}
                <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-charcoal to-navy-dark">
                    <div className="hero-grid absolute inset-0 opacity-40" />
                    <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-champagne/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="relative font-display text-6xl font-bold text-champagne/40 transition-transform duration-500 group-hover:scale-110">
                        {eq.name.charAt(0)}
                    </span>
                </div>

                <div className="p-6">
                    <div className="mb-3 flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-bold text-navy">{eq.name}</h3>
                        <StockBadge eq={eq} />
                    </div>

                    {eq.description && (
                        <p className="mb-5 text-sm leading-relaxed text-charcoal/70">
                            {eq.description}
                        </p>
                    )}

                    <div className="mb-5 flex items-end justify-between">
                        <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/40">
                                Harga / hari
                            </p>
                            <p className="font-display text-2xl font-bold text-champagne-dark">
                                {formatRupiah(eq.price_per_day)}
                            </p>
                        </div>
                    </div>

                    <MagneticButton
                        href={available ? `/penyewaan/${eq.slug}` : '#'}
                        className={`w-full rounded-full px-5 py-2.5 text-center text-sm font-semibold transition-colors ${
                            available
                                ? 'bg-champagne text-navy hover:bg-champagne-light'
                                : 'cursor-not-allowed bg-ivory-dark text-charcoal/40'
                        }`}
                    >
                        {eq.is_active
                            ? eq.stock_available > 0
                                ? 'Sewa Sekarang'
                                : 'Stok Habis'
                            : 'Nonaktif'}
                    </MagneticButton>
                </div>
            </div>
        </Reveal>
    );
}

export default function Rental({ equipments }) {
    return (
        <Layout>
            {/* Header */}
            <section className="relative overflow-hidden bg-navy-dark py-20">
                <div className="hero-grid absolute inset-0 opacity-30" />
                <div className="animate-float-blob pointer-events-none absolute -top-24 right-[-5%] h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
                <EmblemField className="opacity-50" />
                <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Penyewaan
                    </p>
                    <h1 className="mb-4 font-display text-4xl font-extrabold tracking-tight text-ivory md:text-5xl">
                        Peralatan profesional
                    </h1>
                    <p className="max-w-2xl text-base text-ivory/60 md:text-lg">
                        Sewa kamera, audio, lighting, dan aksesoris untuk kebutuhan
                        event, syuting, atau produksi konten Anda.
                    </p>
                </div>
            </section>

            <section className="py-14 md:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {equipments.map((eq, i) => (
                            <EquipmentCard key={eq.id} eq={eq} index={i} />
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
