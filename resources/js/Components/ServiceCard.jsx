import React from 'react';
import { Link } from '@inertiajs/react';
import Reveal from './Reveal';
import AnimatedServiceIcon from './AnimatedServiceIcon';

export default function ServiceCard({ service, index = 0 }) {
    const href = `/layanan/katalog?category=${service.id}`;

    return (
        <Reveal delay={index * 35}>
            <Link
                href={href}
                prefetch
                className="card-interactive group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-ivory shadow-sm hover:border-champagne/70 hover:shadow-[0_18px_42px_-16px_rgba(198,167,110,0.4)]"
            >
                {/* Interactive Animated Icon Header */}
                <AnimatedServiceIcon
                    name={service.name}
                    categoryId={service.id}
                    badgeLabel={service.badge}
                    priceTag={service.startPrice}
                />

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-display text-lg font-bold text-navy sm:text-xl">
                        {service.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/80">
                        {service.desc}
                    </p>
                    {service.bestFor && (
                        <p className="mt-3 rounded-xl bg-ivory-dark/60 px-3 py-2 text-xs text-charcoal/75">
                            <span className="font-semibold text-navy">Cocok untuk:</span>{' '}
                            {service.bestFor}
                        </p>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-3.5">
                        <span className="text-sm font-semibold text-champagne-dark transition-colors group-hover:text-navy">
                            Lihat Pilihan Paket
                        </span>
                        <span className="text-lg text-champagne-dark transition-transform duration-200 group-hover:translate-x-1.5">
                            →
                        </span>
                    </div>
                </div>
            </Link>
        </Reveal>
    );
}
