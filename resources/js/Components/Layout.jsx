import React, { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { SITE_CONFIG, buildWaUrl } from '../data/siteContent';

export default function Layout({ children }) {
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const progressRef = useRef(null);

    const pathname = url.split('?')[0];

    const navItems = [
        { label: 'Beranda', href: '/', exact: true },
        { label: 'Layanan', href: '/layanan', exact: false },
        { label: 'Portofolio', href: '/portofolio', exact: false },
        { label: 'Tentang', href: '/tentang', exact: false },
    ];

    const isActive = (item) =>
        item.exact ? pathname === item.href : pathname.startsWith(item.href);

    // Zero-rerender GPU scroll progress bar
    useEffect(() => {
        const bar = progressRef.current;
        if (!bar) return;

        let ticking = false;
        const update = () => {
            const doc = document.documentElement;
            const scrollable = doc.scrollHeight - window.innerHeight;
            const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
            bar.style.transform = `scaleX(${progress})`;
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [pathname]);

    const waHref = buildWaUrl('Halo Vezta Studio, saya ingin memesan jasa di website Anda.');

    return (
        <div className="flex min-h-screen flex-col bg-ivory">
            <header className="sticky top-0 z-50 border-b border-charcoal/40 bg-navy">
                {/* Scroll progress hairline */}
                <div
                    ref={progressRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] origin-left bg-gradient-to-r from-champagne-dark via-champagne to-champagne-light"
                    style={{ transform: 'scaleX(0)' }}
                />

                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between gap-4">
                        <Link
                            href="/"
                            className="group flex items-center gap-2 transition-transform duration-200 hover:scale-[1.02]"
                        >
                            <span className="font-display text-xl font-bold tracking-tight text-ivory sm:text-2xl">
                                Vezta<span className="text-champagne transition-colors group-hover:text-champagne-light">Studio</span>
                            </span>
                        </Link>

                        {/* desktop & tablet landscape nav */}
                        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                            {navItems.map((item) => {
                                const active = isActive(item);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        prefetch
                                        className={`nav-link text-sm font-medium transition-colors ${
                                            active
                                                ? 'nav-link-active text-champagne'
                                                : 'text-ivory/75 hover:text-ivory'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="hidden md:block">
                            <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-animated inline-flex items-center gap-1.5 rounded-full bg-champagne px-5 py-2 text-sm font-semibold text-navy shadow-md shadow-champagne/15 hover:bg-champagne-light hover:shadow-lg hover:shadow-champagne/25"
                            >
                                <span>Pesan Sekarang</span>
                            </a>
                        </div>

                        {/* mobile menu button */}
                        <button
                            type="button"
                            className="btn-pill flex h-10 w-10 items-center justify-center rounded-lg text-ivory hover:bg-ivory/10 md:hidden"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label="Buka menu"
                            aria-expanded={mobileOpen}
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
                    <nav className="animate-page-in border-t border-charcoal/30 bg-navy px-4 py-4 md:hidden">
                        <div className="flex flex-col gap-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    prefetch
                                    onClick={() => setMobileOpen(false)}
                                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                                        isActive(item)
                                            ? 'bg-champagne/15 text-champagne'
                                            : 'text-ivory/80 hover:bg-ivory/5 hover:text-ivory'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="btn-animated mt-3 rounded-full bg-champagne px-5 py-3 text-center text-sm font-semibold text-navy hover:bg-champagne-light"
                            >
                                Pesan Sekarang · WA Admin
                            </a>
                        </div>
                    </nav>
                )}
            </header>

            <main key={pathname} className="animate-page-in flex-1">
                {children}
            </main>

            <footer className="border-t border-charcoal/30 bg-navy">
                <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                        <div>
                            <span className="font-display text-base font-bold text-ivory">
                                Vezta<span className="text-champagne">Studio</span>
                            </span>
                            <p className="mt-1 text-xs text-ivory/50">
                                WhatsApp Admin:{' '}
                                <a
                                    href={waHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-champagne transition-colors hover:text-champagne-light hover:underline"
                                >
                                    {SITE_CONFIG.waNumber}
                                </a>
                            </p>
                        </div>
                        <span className="text-xs text-ivory/50">
                            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
