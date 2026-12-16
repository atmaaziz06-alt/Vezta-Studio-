import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import EmblemField from '../Components/EmblemField';

const steps = ['Kontak', 'Detail & Upload', 'Review & Setuju'];

export default function Order({
    categories,
    equipments,
    maxUploadImageMb,
    maxUploadDocMb,
    waTestMode,
}) {
    const { data, setData, post, isSubmitting, errors, reset, progress } = useForm({
        customer_name: '',
        customer_phone: '',
        category_id: null,
        detail: {},
        rentals: [],
        terms_accepted: false,
        files: [],
    });

    const [activeStep, setActiveStep] = useState(1);
    const activeCategory = categories.find((c) => c.id === Number(data.category_id));

    const set = (key, value) => setData(key, value);

    const validateStep1 = () => {
        if (!data.customer_name.trim()) {
            errors.customer_name = 'Nama wajib diisi.';
            return false;
        }
        if (!data.customer_phone) {
            errors.customer_phone = 'Nomor HP wajib diisi.';
            return false;
        }
        // Validasi format +62
        const phone = String(data.customer_phone);
        const normalized = phone.replace(/\s/g, '');
        const valid = /^(\+62|62|0)8\d{8,12}$/.test(normalized);
        if (!valid) {
            errors.customer_phone =
                'Nomor telepon tidak valid. Gunakan format +628xxxxxxx atau 08xxxxxxx.';
            return false;
        }
        errors.customer_phone = null;
        if (!data.category_id) {
            errors.category_id = 'Kategori wajib dipilih.';
            return false;
        }
        errors.category_id = null;
        return true;
    };

    const validateStep2 = () => {
        // Validasi file
        const imageExts = ['jpg', 'jpeg', 'png', 'webp'];
        const docExts = ['pdf', 'docx', 'pptx'];
        for (const f of data.files || []) {
            const ext = f.name.split('.').pop().toLowerCase();
            const sizeMb = f.size / 1024 / 1024;
            if (imageExts.includes(ext) && sizeMb > maxUploadImageMb) {
                errors.files = `Ukuran file gambar maksimal ${maxUploadImageMb}MB.`;
                return false;
            }
            if (docExts.includes(ext) && sizeMb > maxUploadDocMb) {
                errors.files = `Ukuran file dokumen maksimal ${maxUploadDocMb}MB.`;
                return false;
            }
            if (!imageExts.includes(ext) && !docExts.includes(ext)) {
                errors.files =
                    'Format file tidak didukung. Gunakan JPG, PNG, WebP, PDF, DOCX, atau PPTX.';
                return false;
            }
        }
        errors.files = null;

        // Validasi rentals jika kategori rental
        if (activeCategory?.is_rental && data.rentals?.length > 0) {
            for (const r of data.rentals) {
                if (!r.eq_id || !r.date_start || !r.date_end) {
                    errors.rentals = 'Lengkapi semua detail sewa.';
                    return false;
                }
                if (new Date(r.date_end) < new Date(r.date_start)) {
                    errors.rentals = 'Tanggal selesai harus setelah tanggal mulai.';
                    return false;
                }
            }
        }
        errors.rentals = null;
        return true;
    };

    const handleNext = () => {
        if (activeStep === 1 && validateStep1()) {
            setActiveStep(2);
        } else if (activeStep === 2 && validateStep2()) {
            setActiveStep(3);
        }
    };

    const handleBack = () => {
        if (activeStep > 1) setActiveStep(activeStep - 1);
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files || []);
        set('files', files);
    };

    const addRental = () => {
        set('rentals', [
            ...(data.rentals || []),
            { eq_id: equipments[0]?.id || null, date_start: '', date_end: '', qty: 1 },
        ]);
    };

    const updateRental = (index, field, value) => {
        const rentals = [...data.rentals];
        rentals[index] = { ...rentals[index], [field]: value };
        set('rentals', rentals);
    };

    const removeRental = (index) => {
        set('rentals', data.rentals.filter((_, i) => i !== index));
    };

    const handleToS = (e) => {
        set('terms_accepted', e.target.checked);
        if (e.target.checked) errors.terms_accepted = null;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!data.terms_accepted) {
            errors.terms_accepted = 'Anda harus menyetujui Terms of Service.';
            return;
        }
        post('/pesan', {
            _method: 'POST',
            only: [
                'customer_name',
                'customer_phone',
                'category_id',
                'detail',
                'rentals',
                'terms_accepted',
                'files',
            ],
            preserveScroll: true,
        });
    };

    return (
        <Layout>
            {/* Header */}
            <section className="relative overflow-hidden bg-navy-dark py-16">
                <div className="hero-grid absolute inset-0 opacity-30" />
                <div className="animate-float-blob pointer-events-none absolute -top-24 right-[-5%] h-80 w-80 rounded-full bg-champagne/10 blur-3xl" />
                <EmblemField className="opacity-45" />
                <div className="relative z-10 mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                    <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-champagne/80">
                        Pesan Layanan
                    </p>
                    <h1 className="font-display text-4xl font-extrabold tracking-tight text-ivory">
                        Mulai proyek Anda
                    </h1>
                    <p className="mt-3 text-ivory/60">
                        Isi 3 langkah singkat — konfirmasi via WhatsApp.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-12 md:py-16">
                <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                    {/* Progress Steps */}
                    <Reveal>
                        <div className="mb-10 flex items-center">
                            {steps.map((step, i) => (
                                <React.Fragment key={step}>
                                    <div className="flex flex-col items-center gap-2">
                                        <div
                                            className={`flex h-11 w-11 items-center justify-center rounded-full font-mono text-sm font-bold transition-all duration-500 ${
                                                i + 1 <= activeStep
                                                    ? 'bg-champagne text-navy shadow-lg shadow-champagne/30 ring-4 ring-champagne/15'
                                                    : 'bg-ivory-dark/50 text-charcoal/40'
                                            }`}
                                        >
                                            {i + 1 <= activeStep ? '✓' : i + 1}
                                        </div>
                                        <span
                                            className={`whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-wider ${
                                                i + 1 <= activeStep ? 'text-champagne-dark' : 'text-charcoal/40'
                                            }`}
                                        >
                                            {step}
                                        </span>
                                    </div>
                                    {i < steps.length - 1 && (
                                        <div
                                            className={`mx-3 mb-6 h-px flex-1 transition-colors duration-500 ${
                                                i + 1 < activeStep ? 'bg-champagne' : 'bg-charcoal/15'
                                            }`}
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </Reveal>

                    <form onSubmit={handleSubmit}>
                        {/* ===== TAHAP 1: DATA KONTAK ===== */}
                        {activeStep === 1 && (
                            <div className="space-y-6 rounded-2xl border border-charcoal/15 bg-ivory-dark/30 p-6">
                                <div>
                                    <label
                                        className="mb-2 block text-sm font-semibold text-charcoal"
                                        htmlFor="customer_name"
                                    >
                                        Nama Lengkap *
                                    </label>
                                    <input
                                        id="customer_name"
                                        type="text"
                                        value={data.customer_name}
                                        onChange={(e) => set('customer_name', e.target.value)}
                                        placeholder="Nama Anda"
                                        className="w-full rounded-xl border border-charcoal/20 bg-ivory px-4 py-3 text-sm focus:border-champagne focus:ring-2 focus:ring-champagne/20 focus:outline-none"
                                    />
                                    {errors.customer_name && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.customer_name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        className="mb-2 block text-sm font-semibold text-charcoal"
                                        htmlFor="customer_phone"
                                    >
                                        Nomor HP (format +62 atau 08...) *
                                    </label>
                                    <input
                                        id="customer_phone"
                                        type="tel"
                                        value={data.customer_phone}
                                        onChange={(e) => set('customer_phone', e.target.value)}
                                        placeholder="+6281234567890"
                                        className="w-full rounded-xl border border-charcoal/20 bg-ivory px-4 py-3 text-sm focus:border-champagne focus:ring-2 focus:ring-champagne/20 focus:outline-none"
                                    />
                                    {errors.customer_phone && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.customer_phone}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        className="mb-2 block text-sm font-semibold text-charcoal"
                                        htmlFor="category_id"
                                    >
                                        Pilih Kategori *
                                    </label>
                                    <select
                                        id="category_id"
                                        value={data.category_id || ''}
                                        onChange={(e) =>
                                            set('category_id', e.target.value || null)
                                        }
                                        className="w-full rounded-xl border border-charcoal/20 bg-ivory px-4 py-3 text-sm focus:border-champagne focus:ring-2 focus:ring-champagne/20 focus:outline-none"
                                    >
                                        <option value="" disabled>
                                            — Pilih Kategori —
                                        </option>
                                        {categories.map((c) => (
                                            <option key={c.id} value={c.id}>
                                                {c.name}
                                                {c.is_rental ? ' (Penyewaan)' : ''}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.category_id && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.category_id}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ===== TAHAP 2: DETAIL & UPLOAD ===== */}
                        {activeStep === 2 && (
                            <div className="space-y-6 rounded-2xl border border-charcoal/15 bg-ivory-dark/30 p-6">
                                <div className="rounded-xl bg-navy/5 p-4">
                                    <p className="text-sm font-medium text-navy">
                                        Kategori: <strong>{activeCategory?.name}</strong>
                                    </p>
                                </div>

                                {/* Field dinamis per kategori */}
                                {activeCategory && !activeCategory.is_rental && (
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label
                                                className="mb-2 block text-sm font-semibold text-charcoal"
                                                htmlFor="deadline"
                                            >
                                                Deadline
                                            </label>
                                            <input
                                                id="deadline"
                                                type="date"
                                                value={data.detail?.deadline || ''}
                                                onChange={(e) =>
                                                    set('detail', {
                                                        ...data.detail,
                                                        deadline: e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-xl border border-charcoal/20 bg-ivory px-4 py-3 text-sm focus:border-champagne focus:ring-2 focus:ring-champagne/20 focus:outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label
                                                className="mb-2 block text-sm font-semibold text-charcoal"
                                                htmlFor="duration"
                                            >
                                                Durasi / Jumlah
                                            </label>
                                            <input
                                                id="duration"
                                                type="text"
                                                placeholder="mis. 30 hari"
                                                value={data.detail?.duration || ''}
                                                onChange={(e) =>
                                                    set('detail', {
                                                        ...data.detail,
                                                        duration: e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-xl border border-charcoal/20 bg-ivory px-4 py-3 text-sm focus:border-champagne focus:ring-2 focus:ring-champagne/20 focus:outline-none"
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label
                                                className="mb-2 block text-sm font-semibold text-charcoal"
                                                htmlFor="notes"
                                            >
                                                Catatan / Brief
                                            </label>
                                            <textarea
                                                id="notes"
                                                rows="4"
                                                value={data.detail?.notes || ''}
                                                onChange={(e) =>
                                                    set('detail', {
                                                        ...data.detail,
                                                        notes: e.target.value,
                                                    })
                                                }
                                                className="w-full rounded-xl border border-charcoal/20 bg-ivory px-4 py-3 text-sm focus:border-champagne focus:ring-2 focus:ring-champagne/20 focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Detail sewa jika kategori rental */}
                                {activeCategory?.is_rental && (
                                    <div>
                                        <div className="mb-4 flex items-center justify-between">
                                            <h3 className="text-sm font-semibold text-charcoal">
                                                Detail Penyewaan
                                            </h3>
                                            <button
                                                type="button"
                                                onClick={addRental}
                                                className="rounded-full bg-champagne/15 px-4 py-1.5 text-xs font-semibold text-champagne-dark hover:bg-champagne/25"
                                            >
                            + Tambah Item
                                            </button>
                                        </div>
                                        {data.rentals?.length === 0 && (
                                            <p className="rounded-xl border border-dashed border-charcoal/30 bg-ivory p-4 text-center text-sm text-charcoal/50">
                                                Belum ada item sewa. Klik "Tambah Item" untuk
                                                menambahkan.
                                            </p>
                                        )}
                                        {data.rentals?.map((rental, index) => (
                                            <div
                                                key={index}
                                                className="mb-3 rounded-xl border border-charcoal/15 bg-ivory p-4"
                                            >
                                                <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                                    <select
                                                        value={rental.eq_id || ''}
                                                        onChange={(e) =>
                                                            updateRental(
                                                                index,
                                                                'eq_id',
                                                                Number(e.target.value)
                                                            )
                                                        }
                                                        className="w-full rounded-lg border border-charcoal/20 px-3 py-2 text-sm focus:border-champagne focus:outline-none"
                                                    >
                                                        <option value="" disabled>
                                                            Pilih Peralatan
                                                        </option>
                                                        {equipments.map((eq) => (
                                                            <option key={eq.id} value={eq.id}>
                                                                {eq.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <input
                                                        type="date"
                                                        value={rental.date_start}
                                                        onChange={(e) =>
                                                            updateRental(
                                                                index,
                                                                'date_start',
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-lg border border-charcoal/20 px-3 py-2 text-sm focus:border-champagne focus:outline-none"
                                                        placeholder="Tanggal mulai"
                                                    />
                                                    <input
                                                        type="date"
                                                        value={rental.date_end}
                                                        onChange={(e) =>
                                                            updateRental(
                                                                index,
                                                                'date_end',
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-lg border border-charcoal/20 px-3 py-2 text-sm focus:border-champagne focus:outline-none"
                                                        placeholder="Tanggal selesai"
                                                    />
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <label className="flex items-center gap-2 text-xs text-charcoal/50">
                                                        Jumlah:
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            value={rental.qty || 1}
                                                            onChange={(e) =>
                                                                updateRental(
                                                                    index,
                                                                    'qty',
                                                                    Number(e.target.value)
                                                                )
                                                            }
                                                            className="w-20 rounded-lg border border-charcoal/20 px-3 py-1.5 text-sm"
                                                        />
                                                    </label>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeRental(index)}
                                                        className="text-xs font-medium text-red-500 hover:underline"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        {errors.rentals && (
                                            <p className="text-xs text-red-500">
                                                {errors.rentals}
                                            </p>
                                        )}
                                    </div>
                                )}

                                {/* Upload Berkas */}
                                <div>
                                    <label
                                        className="mb-2 block text-sm font-semibold text-charcoal"
                                        htmlFor="files"
                                    >
                                        Upload Berkas (Brief / RDP / RFI)
                                    </label>
                                    <input
                                        id="files"
                                        type="file"
                                        multiple
                                        accept=".jpg,.jpeg,.png,.webp,.pdf,.docx,.pptx"
                                        onChange={handleFileChange}
                                        className="w-full rounded-xl border border-charcoal/20 bg-ivory px-4 py-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-champagne/15 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-champagne-dark hover:file:bg-champagne/25"
                                    />
                                    <p className="mt-1 text-xs text-charcoal/50">
                                        Format: JPG, PNG, WebP (maks {maxUploadImageMb}MB) atau
                                        PDF, DOCX, PPTX (maks {maxUploadDocMb}MB). Maksimal 5
                                        file.
                                    </p>
                                    {errors.files && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.files}
                                        </p>
                                    )}
                                    {data.files?.length > 0 && (
                                        <ul className="mt-2 space-y-1">
                                            {data.files.map((f, i) => (
                                                <li
                                                    key={i}
                                                    className="flex items-center justify-between rounded-lg bg-ivory px-3 py-2 text-xs"
                                                >
                                                    <span className="truncate text-charcoal/80">
                                                        {f.name}
                                                    </span>
                                                    <span className="ml-2 text-charcoal/40">
                                                        {(f.size / 1024 / 1024).toFixed(1)}
                                                        MB
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ===== TAHAP 3: REVIEW & TO'S ===== */}
                        {activeStep === 3 && (
                            <div className="space-y-6 rounded-2xl border border-charcoal/15 bg-ivory-dark/30 p-6">
                                <h3 className="font-display text-lg font-semibold text-navy">
                                    Review Pesanan
                                </h3>

                                <div className="rounded-xl bg-ivory p-5">
                                    <dl className="divide-y divide-charcoal/10">
                                        <div className="flex justify-between py-2">
                                            <dt className="text-sm text-charcoal/50">
                                                Nama
                                            </dt>
                                            <dd className="text-sm font-semibold text-navy">
                                                {data.customer_name}
                                            </dd>
                                        </div>
                                        <div className="flex justify-between py-2">
                                            <dt className="text-sm text-charcoal/50">
                                                No. HP
                                            </dt>
                                            <dd className="text-sm font-semibold text-navy">
                                                {data.customer_phone}
                                            </dd>
                                        </div>
                                        <div className="flex justify-between py-2">
                                            <dt className="text-sm text-charcoal/50">
                                                Kategori
                                            </dt>
                                            <dd className="text-sm font-semibold text-navy">
                                                {activeCategory?.name || '—'}
                                            </dd>
                                        </div>
                                        {Object.keys(data.detail || {}).length > 0 && (
                                            <div className="flex justify-between py-2">
                                                <dt className="text-sm text-charcoal/50">
                                                    Detail
                                                </dt>
                                                <dd className="max-w-[60%] text-right text-sm text-charcoal/80">
                                                    {Object.entries(data.detail)
                                                        .filter(([, v]) => v)
                                                        .map(([k, v]) => `${k}: ${v}`)
                                                        .join(' · ') || '—'}
                                                </dd>
                                            </div>
                                        )}
                                        {data.rentals?.length > 0 && (
                                            <div className="flex justify-between py-2">
                                                <dt className="text-sm text-charcoal/50">
                                                    Item Sewa
                                                </dt>
                                                <dd className="max-w-[60%] text-right text-sm text-charcoal/80">
                                                    {data.rentals.length} item
                                                </dd>
                                            </div>
                                        )}
                                        {data.files?.length > 0 && (
                                            <div className="flex justify-between py-2">
                                                <dt className="text-sm text-charcoal/50">
                                                    Berkas
                                                </dt>
                                                <dd className="text-sm font-semibold text-navy">
                                                    {data.files.length} file
                                                </dd>
                                            </div>
                                        )}
                                    </dl>
                                </div>

                                <div>
                                    <label className="flex items-start gap-3 rounded-xl bg-ivory p-4">
                                        <input
                                            type="checkbox"
                                            checked={data.terms_accepted}
                                            onChange={handleToS}
                                            className="mt-0.5 h-5 w-5 rounded border-charcoal/30 text-champagne focus:ring-champagne/50"
                                        />
                                        <span className="text-sm leading-relaxed text-charcoal/80">
                                            Saya setuju dengan{' '}
                                            <strong>
                                                Terms of Service
                                            </strong>{' '}
                                            Vezta Studio dan memahami bahwa data yang
                                            saya berikan akan digunakan untuk keperluan
                                            fulfillment pesanan. *
                                        </span>
                                    </label>
                                    {errors.terms_accepted && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.terms_accepted}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ===== NAVIGASI ===== */}
                        <div className="mt-8 flex items-center justify-between">
                            {activeStep > 1 ? (
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="rounded-full px-5 py-2.5 text-sm font-semibold text-charcoal/70 transition-colors hover:bg-ivory-dark/50"
                                >
                                    ← Kembali
                                </button>
                            ) : (
                                <span />
                            )}

                            {activeStep < 3 ? (
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className="rounded-full bg-champagne px-8 py-3 text-sm font-semibold text-navy shadow-md shadow-champagne/25 transition-all duration-300 hover:scale-[1.03] hover:bg-champagne-light"
                                    data-cursor="hover"
                                >
                                    Lanjut →
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`rounded-full px-8 py-3 text-sm font-semibold shadow-md transition-all duration-300 ${
                                        data.terms_accepted
                                            ? 'bg-champagne text-navy shadow-champagne/25 hover:bg-champagne-light'
                                            : 'cursor-not-allowed bg-ivory-dark text-charcoal/30'
                                    }`}
                                >
                                    {isSubmitting ? 'Mengirim...' : 'Kirim Pesanan ✓'}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </section>
        </Layout>
    );
}
