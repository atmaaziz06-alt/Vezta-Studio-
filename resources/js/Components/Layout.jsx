import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import Cursor from './Cursor';

const WA_NUMBER = '6289620073008';

export default function Layout({ children }) {
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = [
        { label: 'Beranda', href: '/', exact: true },
        { label: 'Layanan', href: '/layanan', exact: false },
        { label: 'Portofolio', href: '/portofolio', exact: false },
        { label: 'Tentang', href: '/tentang', exact: false },
    ];

    const isActive = (item) =>
        item.exact ? url === item.href : url.startsWith(item.href);

    return (
        <div className="min-h-screen bg-ivory">
            <Cursor />
            <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur border-b border-charcoal/40">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="font-display text-2xl font-bold tracking-tight text-ivory">
                                Vezta<span className="text-champagne">Studio</span>
                            </span>
                        </Link>

                        {/* desktop nav */}
                        <nav className="hidden md:flex items-center gap-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`text-sm font-medium transition-colors ${
                                        isActive(item)
                                            ? 'text-champagne'
                                            : 'text-ivory/70 hover:text-ivory'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="hidden md:block">
                            <Link
                                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Vezta Studio, saya ingin memesan jasa di website Anda.')}`}
                                target="_blank"
                                className="rounded-full bg-champagne px-5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-champagne-light"
                            >
                                Pesan Sekarang
                            </Link>
                        </div>

                        {/* mobile menu button */}
                        <button
                            className="md:hidden text-ivory"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label="Buka menu"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                {mobileOpen
                                    ? <path d="M6 6l12 12M18 6L6 18" />
                                    : <path d="M3 6h18M3 12h18M3 18h18" />}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* mobile menu */}
                {mobileOpen && (
                    <nav className="md:hidden border-t border-charcoal/30 bg-navy px-4 py-4">
                        <div className="flex flex-col gap-3">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`text-sm font-medium ${
                                        isActive(item) ? 'text-champagne' : 'text-ivory/70'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Vezta Studio, saya ingin memesan jasa di website Anda.')}`}
                                target="_blank"
                                className="mt-2 rounded-full bg-champagne px-5 py-2.5 text-center text-sm font-semibold text-navy"
                            >
                                Pesan Sekarang
                            </Link>
                        </div>
                    </nav>
                )}
            </header>

            <main>{children}</main>

            <footer className="border-t border-charcoal/30 bg-navy">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col md:flex-row justify-between gap-4 items-center">
                        <span className="text-sm font-semibold text-ivory">
                            Vezta Studio
                        </span>
                        <span className="text-xs text-ivory/50">
                            © {new Date().getFullYear()} Vezta Studio. All rights reserved.
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
