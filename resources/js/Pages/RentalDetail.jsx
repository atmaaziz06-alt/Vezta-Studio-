import React from 'react';
import { Link } from '@inertiajs/react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import EmblemField from '../Components/EmblemField';

const formatRupiah = (value) => 'Rp ' + Number(value).toLocaleString('id-ID');

export default function RentalDetail({ equipment }) {
    const specs = equipment.specs || {};
    const available = equipment.is_active && equipment.stock_available > 0;

    return (
        <Layout>
            {/* Hero strip */}
            <section className="relative overflow-hidden bg-navy-dark py-16">
                <div className="hero-grid absolute inset-0 opacity-30" />
                <div className="animate-float-blob pointer-events-none absolute -top-24 right-[-5%] h-80 w-80 rounded-full bg-champagne/10 blur-3xl" />
                <EmblemField className="opacity-45" />
                <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/penyewaan"
                        className="mb-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-ivory/50 transition-colors hover:text-champagne"
                    >
                        <span className="transition-transform duration-300 hover:-translate-x-1">←</span>
                        Kembali ke Peralatan
                    </Link>
                    <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
                            Penyewaan
                        </span>
                        {available ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/15 px-3 py-1 font-mono text-xs font-semibold text-green-400 ring-1 ring-green-500/30">
                                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse-soft" />
                                {equipment.stock_available} tersedia
                            </span>
                        ) : (
                            <span className="rounded-full bg-red-500/15 px-3 py-1 font-mono text-xs font-semibold text-red-400 ring-1 ring-red-500/30">
                                {equipment.is_active ? 'Stok habis' : 'Nonaktif'}
                            </span>
                        )}
                    </div>
                    <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ivory md:text-5xl">
                        {equipment.name}
                    </h1>
                </div>
            </section>

            <section className="py-14 md:py-20">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
                        {/* Visual */}
                        <Reveal className="lg:col-span-2">
                            <div
                                className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-charcoal to-navy-dark shadow-xl lg:sticky lg:top-24"
                                data-cursor="hover"
                            >
                                <div className="hero-grid absolute inset-0 opacity-40" />
                                <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-champagne/15 blur-3xl" />
                                <span className="relative font-display text-[7rem] font-bold leading-none text-champagne/35 md:text-[9rem]">
                                    {equipment.name.charAt(0)}
                                </span>
                                <div className="absolute bottom-5 left-5 right-5">
                                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ivory/40">
                                        {equipment.category?.name || 'Peralatan Studio'}
                                    </p>
                                </div>
                            </div>
                        </Reveal>

                        {/* Detail */}
                        <div className="lg:col-span-3">
                            <Reveal delay={100}>
                                <p className="mb-8 text-base leading-relaxed text-charcoal/80">
                                    {equipment.description}
                                </p>
                            </Reveal>

                            {/* Price + stock */}
                            <Reveal delay={180}>
                                <div className="mb-10 grid grid-cols-2 gap-4">
                                    <div className="rounded-2xl border border-champagne/30 bg-gradient-to-br from-navy to-navy-dark p-6 text-ivory shadow-lg">
                                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne/70">
                                            Harga Sewa
                                        </p>
                                        <p className="mt-2 font-display text-3xl font-extrabold text-champagne md:text-4xl">
                                            {formatRupiah(equipment.price_per_day)}
                                        </p>
                                        <p className="mt-1 font-mono text-xs text-ivory/50">per hari</p>
                                    </div>
                                    <div className="rounded-2xl border border-charcoal/15 bg-ivory-dark/40 p-6">
                                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/50">
                                            Stok
                                        </p>
                                        <p className={`mt-2 font-display text-3xl font-extrabold md:text-4xl ${
                                            equipment.stock_available > 0 ? 'text-navy' : 'text-red-400'
                                        }`}>
                                            {equipment.stock_available}
                                            <span className="text-lg font-medium text-charcoal/40">
                                                / {equipment.stock_total}
                                            </span>
                                        </p>
                                        <p className="mt-1 font-mono text-xs text-charcoal/50">unit tersedia</p>
                                    </div>
                                </div>
                            </Reveal>

                            {/* Specs */}
                            {Object.keys(specs).length > 0 && (
                                <Reveal delay={260}>
                                    <h2 className="mb-5 font-display text-xl font-bold text-navy">
                                        Spesifikasi
                                    </h2>
                                    <dl className="mb-10 overflow-hidden rounded-2xl border border-charcoal/15">
                                        {Object.entries(specs).map(([key, value], i) => (
                                            <div
                                                key={key}
                                                className={`flex items-center justify-between gap-6 px-5 py-3.5 ${
                                                    i % 2 === 0 ? 'bg-ivory-dark/30' : 'bg-ivory'
                                                }`}
                                            >
                                                <dt className="font-mono text-xs font-medium uppercase tracking-wider text-charcoal/50">
                                                    {key
                                                        .replace(/_/g, ' ')
                                                        .replace(/^\w/, (c) => c.toUpperCase())}
                                                </dt>
                                                <dd className="text-right text-sm font-semibold text-navy">
                                                    {value}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </Reveal>
                            )}

                            {/* CTA */}
                            <Reveal delay={320}>
                                <MagneticButton
                                    href={available ? `/pesan?equipment=${equipment.slug}` : '#'}
                                    className={`w-full rounded-full px-8 py-4 text-base font-semibold shadow-lg transition-colors ${
                                        available
                                            ? 'bg-champagne text-navy shadow-champagne/25 hover:bg-champagne-light'
                                            : 'cursor-not-allowed bg-ivory-dark text-charcoal/40'
                                    }`}
                                >
                                    {available
                                        ? 'Sewakan Sekarang'
                                        : equipment.is_active
                                            ? 'Stok Habis — Hubungi Kami'
                                            : 'Peralatan Nonaktif'}
                                </MagneticButton>
                                {available && (
                                    <p className="mt-4 text-center font-mono text-xs text-charcoal/50">
                                        Pesanan diproses & konfirmasi via WhatsApp
                                    </p>
                                )}
                            </Reveal>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
