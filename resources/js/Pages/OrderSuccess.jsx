import React from 'react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';

export default function OrderSuccess({ order, waUrl, waTestMode, message }) {
    const statusColors = {
        pending: 'bg-ivory-dark/50 text-champagne-dark',
        in_progress: 'bg-ivory-dark/50 text-navy',
        completed: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800',
    };

    const statusLabel = {
        pending: 'Menunggu Konfirmasi',
        in_progress: 'Diproses',
        completed: 'Selesai',
        cancelled: 'Dibatalkan',
    };

    return (
        <Layout>
            <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-ivory py-16">
                {/* backdrop */}
                <div className="animate-float-blob pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
                <div className="hero-grid absolute inset-0 opacity-20" />

                <Reveal className="relative z-10 mx-auto w-full max-w-md px-4 sm:px-6">
                    <div className="overflow-hidden rounded-3xl border border-charcoal/15 bg-ivory shadow-2xl shadow-navy/10">
                        {/* top strip */}
                        <div className="relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-charcoal to-navy-dark">
                            <div className="hero-grid absolute inset-0 opacity-40" />
                            <div
                                className="relative flex h-20 w-20 items-center justify-center rounded-full bg-champagne/20"
                                style={{ animation: 'fade-up 0.8s ease 0.2s both' }}
                            >
                                <svg
                                    className="h-10 w-10 text-champagne"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M5 13l4 4L19 7"
                                        strokeDasharray="24"
                                        strokeDashoffset="24"
                                        style={{ animation: 'draw-line 0.8s ease 0.5s forwards' }}
                                    />
                                </svg>
                            </div>
                        </div>

                        <div className="p-8 text-center">
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-champagne-dark">
                                Berhasil
                            </p>
                            <h1 className="mb-2 font-display text-3xl font-extrabold text-navy">
                                Pesanan Terkirim!
                            </h1>
                            <p className="mb-6 text-sm leading-relaxed text-charcoal/70">
                                {message ||
                                    'Pesanan Anda berhasil dicatat. Kami akan menghubungi Anda segera.'}
                            </p>

                            {/* Order code */}
                            <div className="mb-6 rounded-2xl bg-gradient-to-br from-navy to-navy-dark p-5 text-ivory">
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne/70">
                                    Kode Pesanan
                                </p>
                                <p className="mt-1 font-mono text-3xl font-extrabold tracking-[0.2em] text-champagne">
                                    {order.code}
                                </p>
                            </div>

                            {/* Status */}
                            <div className="mb-6">
                                <span
                                    className={`inline-block rounded-full px-4 py-1.5 text-sm font-semibold ${
                                        statusColors[order.status] || statusColors.pending
                                    }`}
                                >
                                    {statusLabel[order.status] || 'Menunggu Konfirmasi'}
                                </span>
                            </div>

                            {/* Details */}
                            <div className="mb-8 rounded-2xl bg-ivory-dark/30 p-5 text-left">
                                <dl className="divide-y divide-charcoal/10">
                                    <div className="flex justify-between py-2">
                                        <dt className="font-mono text-xs text-charcoal/50">Nama</dt>
                                        <dd className="text-sm font-semibold text-navy">
                                            {order.customer_name}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between py-2">
                                        <dt className="font-mono text-xs text-charcoal/50">No. HP</dt>
                                        <dd className="text-sm font-semibold text-navy">
                                            {order.customer_phone}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between py-2">
                                        <dt className="font-mono text-xs text-charcoal/50">Kategori</dt>
                                        <dd className="text-sm font-semibold text-navy">
                                            {order.category?.name || '—'}
                                        </dd>
                                    </div>
                                </dl>
                            </div>

                            {/* WhatsApp */}
                            <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mb-4 flex items-center justify-center gap-3 rounded-full bg-green-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-green-500/25 transition-all duration-300 hover:scale-[1.02] hover:bg-green-600"
                                data-cursor="hover"
                            >
                                <svg
                                    className="h-5 w-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.658-2.058-.178-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.586-.916-2.18-.048-.125-.097-.345-.32-.345-.222 0-.445.025-.643.049-.198.025-.594.249-.817.547-.222.298-.966 1.932-.942 3.644.025.817.099 1.587.867 2.573.768.986 1.822 1.932 2.788 2.573 1.45.891 2.573 1.189 3.564 1.213.817.025 2.134-.322 2.407-1.264.273-.942.297-1.739.222-1.864-.075-.124-.297-.249-.594-.398z" />
                                    <path d="M12.05 2.025c-5.514 0-9.996 4.473-9.996 9.993 0 2.074.549 3.96 1.496 5.547L2.025 22.21h4.939c.249.025.471.025.744.025 5.514 0 9.995-4.473 9.995-9.993 0-5.519-4.48-9.992-9.996-9.992h-.656zm5.523 14.813c-.148.471-.99.917-1.387.942-.297.025-.744.025-1.164-.025-.817-.099-1.822-.446-3.143-1.213-1.758-1.037-2.947-2.698-3.495-4.286-.05-.099-.471-1.496-.249-2.79.148-.917.817-1.889 1.288-2.112.347-.174.694-.149.99-.124.099.049.471.099.644.099.174 0 .298.025.446.099.099.198.768 1.735.842 1.909.075.174.099.347.049.495-.148.52-.52.644-.495.917.049.223.173.446.297.594.174.199.545.644.594.694.05.05.446.52.917.743.42.2 1.015.298 1.164.347.148.05.297.099.446.099.222.025.495.025.768.099.198.05.297.174.372.223.099.124.148.743.025 1.14" />
                                </svg>
                                Konfirmasi via WhatsApp
                            </a>

                            {waTestMode && (
                                <p className="mb-4 text-xs text-charcoal/50">
                                    Mode test: link WhatsApp mengarah ke nomor Anda sendiri
                                    untuk verifikasi alur.
                                </p>
                            )}

                            <p className="mt-4 text-xs leading-relaxed text-charcoal/40">
                                Jika tombol WhatsApp tidak berfungsi, hubungi kami di:{' '}
                                <strong className="text-charcoal/70">
                                    {order.customer_phone}
                                </strong>
                            </p>
                        </div>
                    </div>
                </Reveal>
            </section>
        </Layout>
    );
}
