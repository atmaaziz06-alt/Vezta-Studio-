import React, { useState } from 'react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import EmblemField from '../Components/EmblemField';

export default function Portfolio({ portfolios, categories }) {
    const [filter, setFilter] = useState('all');

    const filtered =
        filter === 'all'
            ? portfolios
            : portfolios.filter((p) => p.category_id === Number(filter));

    const activeCatName =
        filter === 'all'
            ? 'Semua'
            : categories.find((c) => String(c.id) === filter)?.name || '';

    return (
        <Layout>
            {/* Header */}
            <section className="relative overflow-hidden bg-navy-dark py-20">
                <div className="hero-grid absolute inset-0 opacity-30" />
                <div className="animate-float-blob pointer-events-none absolute -top-20 right-[-5%] h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
                <EmblemField className="opacity-50" />
                <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Portofolio
                    </p>
                    <h1 className="mb-4 font-display text-4xl font-extrabold tracking-tight text-ivory md:text-5xl">
                        Koleksi karya
                    </h1>
                    <p className="max-w-2xl text-base text-ivory/60 md:text-lg">
                        Proyek-proyek yang telah kami kerjakan — dari branding,
                        produksi video, hingga website.
                    </p>
                </div>
            </section>

            <section className="py-14 md:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    {/* Filter */}
                    <Reveal>
                        <div className="mb-10 flex flex-wrap gap-3">
                            <button
                                onClick={() => setFilter('all')}
                                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                                    filter === 'all'
                                        ? 'bg-champagne text-navy shadow-lg shadow-champagne/25'
                                        : 'bg-ivory-dark/50 text-charcoal hover:bg-ivory-dark'
                                }`}
                            >
                                Semua
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setFilter(String(cat.id))}
                                    className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                                        filter === String(cat.id)
                                            ? 'bg-champagne text-navy shadow-lg shadow-champagne/25'
                                            : 'bg-ivory-dark/50 text-charcoal hover:bg-ivory-dark'
                                    }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </Reveal>

                    {filtered.length === 0 ? (
                        <Reveal>
                            <div className="rounded-2xl border border-dashed border-charcoal/30 bg-ivory p-16 text-center">
                                <p className="font-mono text-sm text-charcoal/60">
                                    Belum ada portofolio untuk kategori ini.
                                </p>
                            </div>
                        </Reveal>
                    ) : (
                        <div
                            key={filter}
                            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {filtered.map((item, i) => (
                                <Reveal key={item.id} delay={i * 80}>
                                    <div className="group overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm transition-all duration-300 hover:border-champagne/50 hover:shadow-[0_18px_50px_-15px_rgba(198,167,110,0.3)]">
                                        <div className="relative overflow-hidden bg-navy">
                                            <div className="flex aspect-video items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110">
                                                <span className="font-display text-6xl text-champagne/70">
                                                    {item.title.charAt(0)}
                                                </span>
                                            </div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                            <div className="absolute bottom-4 left-5 right-5 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                                                <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne">
                                                    {activeCatName !== 'Semua'
                                                        ? activeCatName
                                                        : item.category?.name || 'Karya'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <h3 className="font-display text-base font-semibold text-navy">
                                                {item.title}
                                            </h3>
                                            {item.description && (
                                                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </Layout>
    );
}
