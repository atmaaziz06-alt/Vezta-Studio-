import React, { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { SITE_CONFIG, buildWaUrl } from '../data/siteContent';

const FOOTER_SERVICES = [
    { label: 'Edit Video & Konten', href: '/layanan/katalog?category=video' },
    { label: 'Website & Aplikasi', href: '/layanan/katalog?category=website' },
    { label: 'Desain Logo & Foto', href: '/layanan/katalog?category=desain' },
    { label: 'Sewa Alat Studio', href: '/layanan/katalog?category=sewa' },
    { label: 'CV, PPT & Dokumen', href: '/layanan/katalog?category=dokumen' },
];

export default function Layout({ children }) {
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const progressRef = useRef(null);

    const pathname = url.split('?')[0];

    const navItems = [
        { label: 'Beranda', href: '/', matchPrefix: '/', exact: true },
        { label: 'Layanan & Harga', href: '/layanan/katalog', matchPrefix: '/layanan', exact: false },
        { label: 'Hasil Karya', href: '/portofolio', matchPrefix: '/portofolio', exact: false },
        { label: 'Cara Pesan', href: '/tentang', matchPrefix: '/tentang', exact: false },
    ];

    const isActive = (item) =>
        item.exact ? pathname === item.matchPrefix : pathname.startsWith(item.matchPrefix);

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

    const waHref = buildWaUrl('Halo Admin Vezta Studio, saya ingin tanya-tanya / memesan jasa di website Anda.');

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
                            prefetch
                            className="group flex items-center gap-2 transition-transform duration-200 hover:scale-[1.02]"
                        >
                            <span className="font-display text-xl font-bold tracking-tight text-ivory sm:text-2xl">
                                Vezta<span className="text-champagne transition-colors group-hover:text-champagne-light">Studio</span>
                            </span>
                        </Link>

                        {/* desktop & tablet landscape nav */}
                        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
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
                                                : 'text-ivory/80 hover:text-ivory'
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
                                className="btn-animated inline-flex items-center gap-2 rounded-full bg-champagne px-5 py-2 text-sm font-semibold text-navy shadow-md shadow-champagne/15 hover:bg-champagne-light"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                </svg>
                                <span>Chat Admin (WA)</span>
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
                                    className={`rounded-xl px-3.5 py-3 text-sm font-medium transition-colors ${
                                        isActive(item)
                                            ? 'bg-champagne/15 text-champagne'
                                            : 'text-ivory/85 hover:bg-ivory/5 hover:text-ivory'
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
                                💬 Chat Admin Gratis (WA {SITE_CONFIG.waNumber})
                            </a>
                        </div>
                    </nav>
                )}
            </header>

            <main key={pathname} className="animate-page-in flex-1">
                {children}
            </main>

            {/* ===== Footer Rapi, Terstruktur & Responsif ===== */}
            <footer className="border-t border-champagne/20 bg-navy-dark text-ivory">
                <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 lg:px-8 lg:pt-14">
                    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                        {/* Kolom 1: Brand & Sosial */}
                        <div className="sm:col-span-2 lg:col-span-4">
                            <Link href="/" prefetch className="inline-block">
                                <span className="font-display text-2xl font-bold tracking-tight text-ivory">
                                    Vezta<span className="text-champagne">Studio</span>
                                </span>
                            </Link>
                            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/65">
                                Solusi kreatif &amp; digital untuk mahasiswa, UMKM, dan umum.
                                Harga jelas di awal, komunikasi santai lewat WhatsApp, dan bisa
                                revisi sampai cocok.
                            </p>
                            <div className="mt-5 flex flex-wrap items-center gap-2.5">
                                <a
                                    href={SITE_CONFIG.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-pill inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-navy px-3.5 py-1.5 text-xs font-medium text-ivory/85 hover:border-champagne hover:text-champagne"
                                >
                                    <span>Instagram</span>
                                    <span className="text-champagne/70">↗</span>
                                </a>
                                <a
                                    href={SITE_CONFIG.tiktokUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-pill inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-navy px-3.5 py-1.5 text-xs font-medium text-ivory/85 hover:border-champagne hover:text-champagne"
                                >
                                    <span>TikTok</span>
                                    <span className="text-champagne/70">↗</span>
                                </a>
                            </div>
                        </div>

                        {/* Kolom 2: Navigasi */}
                        <div className="lg:col-span-2">
                            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
                                Navigasi
                            </h3>
                            <ul className="space-y-2.5 text-sm text-ivory/75">
                                {navItems.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            prefetch
                                            className="inline-block transition-colors hover:text-champagne"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Kolom 3: Layanan */}
                        <div className="lg:col-span-3">
                            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
                                Layanan Kami
                            </h3>
                            <ul className="space-y-2.5 text-sm text-ivory/75">
                                {FOOTER_SERVICES.map((svc) => (
                                    <li key={svc.href}>
                                        <Link
                                            href={svc.href}
                                            prefetch
                                            className="inline-block transition-colors hover:text-champagne"
                                        >
                                            {svc.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Kolom 4: Kartu Kontak Admin */}
                        <div className="sm:col-span-2 lg:col-span-3">
                            <div className="rounded-2xl border border-champagne/25 bg-navy p-5">
                                <div className="mb-2 flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-champagne">
                                        Admin Siap Membantu
                                    </span>
                                </div>
                                <p className="text-xs leading-relaxed text-ivory/70">
                                    Punya pertanyaan atau mau langsung pesan? Chat admin kami
                                    lewat WhatsApp.
                                </p>
                                <p className="mt-3 font-mono text-sm font-bold text-ivory">
                                    {SITE_CONFIG.waNumber}
                                </p>
                                <p className="text-[11px] text-ivory/50">
                                    Setiap Hari · 08.00 – 22.00 WIB
                                </p>
                                <a
                                    href={waHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-animated mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-champagne px-4 py-2.5 text-xs font-semibold text-navy hover:bg-champagne-light"
                                >
                                    <span>Chat WhatsApp</span>
                                    <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Bottom legal bar */}
                    <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-charcoal/50 pt-6 text-center text-xs text-ivory/50 sm:flex-row sm:text-left">
                        <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Semua hak dilindungi.</p>
                        <p>Tanya-tanya gratis · Harga transparan · Diskon KTM 10%</p>
                    </div>
                </div>
            </footer>

            {/* Tombol Bantuan WhatsApp Melayang — Rapi & Terpusat di Bawah */}
            <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 sm:bottom-5">
                <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat Admin Vezta Studio di WhatsApp"
                    className="btn-animated pointer-events-auto inline-flex items-center justify-center gap-2 rounded-full border border-champagne/55 bg-navy px-5 py-2.5 text-xs font-semibold text-champagne shadow-xl shadow-black/30 hover:border-champagne hover:bg-navy-light sm:px-6 sm:py-3 sm:text-sm"
                >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    <span>Bingung? Chat Admin (WA)</span>
                </a>
            </div>
        </div>
    );
}
