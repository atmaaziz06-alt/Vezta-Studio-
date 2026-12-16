import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import EmblemField from '../Components/EmblemField';
import ServiceCard from '../Components/ServiceCard';

export default function Services({ categories, portfolios }) {
    const [activeFilter, setActiveFilter] = useState('all');
    const serviceCategories = categories.filter((c) => !c.is_rental);

    const filteredPortfolios =
        activeFilter === 'all'
            ? portfolios
            : portfolios.filter((p) => p.category?.id === Number(activeFilter));

    const activeCatName =
        activeFilter === 'all'
            ? 'Semua'
            : serviceCategories.find((c) => String(c.id) === activeFilter)?.name || '';

    return (
        <Layout>
            {/* Header */}
            <section className="relative overflow-hidden bg-navy-dark py-20">
                <div className="hero-grid absolute inset-0 opacity-30" />
                <div className="animate-float-blob pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
                <EmblemField className="opacity-50" />
                <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Layanan
                    </p>
                    <h1 className="mb-4 font-display text-4xl font-extrabold tracking-tight text-ivory md:text-5xl">
                        Temukan jasa yang tepat
                    </h1>
                    <p className="max-w-2xl text-base text-ivory/60 md:text-lg">
                        Dari video, website, hingga fotografi — semua dalam satu tempat.
                    </p>
                </div>
            </section>

            <section className="py-14 md:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    {/* Filter pills */}
                    <Reveal>
                        <div className="mb-10 flex flex-wrap gap-3">
                            <button
                                onClick={() => setActiveFilter('all')}
                                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                                    activeFilter === 'all'
                                        ? 'bg-champagne text-navy shadow-lg shadow-champagne/25'
                                        : 'bg-ivory-dark/50 text-charcoal hover:bg-ivory-dark'
                                }`}
                            >
                                Semua
                            </button>
                            {serviceCategories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveFilter(String(cat.id))}
                                    className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                                        activeFilter === String(cat.id)
                                            ? 'bg-champagne text-navy shadow-lg shadow-champagne/25'
                                            : 'bg-ivory-dark/50 text-charcoal hover:bg-ivory-dark'
                                    }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </Reveal>

                    {/* Service cards — 2 col with tilt */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {serviceCategories.map((cat, i) => (
                            <ServiceCard
                                key={cat.id}
                                cat={cat}
                                portfolioCount={cat.portfolios?.length || 0}
                                index={i}
                            />
                        ))}
                    </div>

                    {/* Filtered portfolios */}
                    {filteredPortfolios.length > 0 && (
                        <div className="mt-20">
                            <Reveal>
                                <h2 className="mb-8 font-display text-2xl font-bold text-navy md:text-3xl">
                                    {activeFilter === 'all' ? 'Semua Portofolio' : `Portofolio: ${activeCatName}`}
                                </h2>
                            </Reveal>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {filteredPortfolios.map((item, i) => (
                                    <Reveal key={item.id} delay={i * 70}>
                                        <div className="group overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm transition-all duration-300 hover:border-champagne/50 hover:shadow-md">
                                            <div className="relative overflow-hidden bg-navy">
                                                <div className="flex aspect-video items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110">
                                                    <span className="font-display text-5xl text-champagne/70">
                                                        {item.title.charAt(0)}
                                                    </span>
                                                </div>
                                                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                            </div>
                                            <div className="p-5">
                                                <h3 className="font-display text-base font-semibold text-navy">
                                                    {item.title}
                                                </h3>
                                                {item.category && (
                                                    <p className="mt-1 text-sm text-champagne-dark">
                                                        {item.category.name}
                                                    </p>
                                                )}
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
                        </div>
                    )}
                </div>
            </section>
        </Layout>
    );
}
