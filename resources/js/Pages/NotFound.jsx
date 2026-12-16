import React from 'react';
import { Link } from '@inertiajs/react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import MagneticButton from '../Components/MagneticButton';
import EmblemField from '../Components/EmblemField';

export default function NotFound() {
    return (
        <Layout>
            <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-navy-dark py-24">
                <div className="hero-grid absolute inset-0 opacity-30" />
                <div className="animate-float-blob pointer-events-none absolute -top-24 left-[15%] h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
                <div className="animate-float-blob-slow pointer-events-none absolute bottom-[-10%] right-[10%] h-80 w-80 rounded-full bg-navy-light/90 blur-3xl" />
                <EmblemField className="opacity-50" />

                <Reveal className="relative z-10 mx-auto max-w-md px-4 text-center sm:px-6">
                    <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Error 404
                    </p>
                    <div className="mb-6 font-display text-8xl font-extrabold tracking-tight text-ivory">
                        4<span className="text-champagne">0</span>4
                    </div>
                    <h1 className="mb-3 font-display text-2xl font-bold text-ivory">
                        Halaman Tidak Ditemukan
                    </h1>
                    <p className="mb-10 text-sm leading-relaxed text-ivory/60">
                        Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.
                    </p>
                    <MagneticButton
                        href="/"
                        className="bg-champagne px-8 py-3.5 text-sm font-semibold text-navy shadow-lg shadow-champagne/25 hover:bg-champagne-light"
                    >
                        Kembali ke Beranda
                    </MagneticButton>
                </Reveal>
            </section>
        </Layout>
    );
}
