# Vezta Studio — Fase 1 (Selesai) + PRD Revisi Final

Status: SELESAI · Service: vezta-studio · Diperbarui: 2026-12-16 03:15

## Sedang dikerjakan
Tidak ada. Fase 1 selesai.

## Status terakhir (apa yang sudah terbukti / sudah deploy)
- Server Inertia di `http://127.0.0.1:8080` (PHP dev server) + Vite dev server
- Semua route public: `/`, `/layanan`, `/portofolio`, `/penyewaan`, `/pesan`, `/penyewaan/{slug}` → 200
- POST `/pesan` (simpan order) → terverifikasi: order code `VS-YYYYMMDD-XXXX` ter-generate, order tersimpan di DB
- **Link WhatsApp diperbaiki** — sekarang mengarah ke nomor Vezta (`VEZTA_WA_NUMBER` di `.env`), bukan nomor pelanggan sendiri
- `WA_TEST_MODE=true` masih aktif — saat testing, link WA tetap mengarah ke nomor pelanggan; setelah deploy set ke `false`
- DB: SQLite (`database/database.sqlite`) — 1 admin, 5 kategori, 10 peralatan, 1 portofolio ter-seed
- Build Vite: sukses
- **Format upload disesuaikan PRD final**: `doc` dihapus, hanya `pdf`, `docx`, `pptx` yang diterima

## Keputusan penting
- Admin awal: `admin@vezta.com` / `changeme123` — `must_change_password` = true
- `VEZTA_WA_NUMBER=6281234567890` di `.env` — ganti ke nomor Vezta asli saat deploy
- DB driver: SQLite untuk lokal; saat deploy ganti ke PostgreSQL
- Queue: sync, Cache: file
- PRD final: tanpa QR Code, tanpa WhatsApp Business API, storage AWS S3 (bucket privat), signed URL untuk admin
- Format upload: gambar maks 5MB, dokumen maks 10MB (sesuai PRD final)

## Langkah berikutnya
> **2026-12-18 revisi (user minta frontend-only)**:
> - WIP Fase 2 dihapus (Pages/Admin, Middleware, alias bootstrap, shared admin).
> - Halaman `/pesan`, `/penyewaan`, `/penyewaan/{slug}` DIHAPUS — route-nya kini redirect ke `/layanan/katalog` (sewa → tab `?category=sewa`). `Order.jsx`, `OrderSuccess.jsx`, `Rental.jsx`, `RentalDetail.jsx`, `Services.jsx`, `StoreOrderRequest.php`, `ServiceCard.jsx` sudah dibuang.
> - CTA katalog ("Pesan Paket Ini" & Video Custom) kini membuka WhatsApp berisi ringkasan paket — bukan lagi form/DB.
> - Home: section layanan = 5 tile kategori → link ke tab katalog; section testimoni dihapus; Portfolio tanpa filter kategori.
> - Backend `storeOrder`/Order DB dibiarkan di codebase tapi tak terpakai — baru dipakai saat Fase 2 (atau dihapus permanen bila user mau).
1. **Fase 2 — Admin Dashboard** (belum dimulai):
   - Login admin (route `/login`)
   - Halaman list order + detail + status change
   - CRUD kategori, CRUD peralatan, CRUD portofolio
   - Halaman testimoni
   - Halaman ganti password (paksa saat `must_change_password=true`)
2. **Deploy**: ganti DB ke PostgreSQL, set `WA_TEST_MODE=false`, ganti `VEZTA_WA_NUMBER` ke nomor asli, isi kredensial S3 di `.env`
3. **Ganti admin password** setelah deploy

## Jangan lakukan (jebakan yang sudah ditemukan)
- Jangan pakai `Inertia\Inertia::render()` di controller yang return `RedirectResponse` (orderSuccess harus Inertia, storeOrder harus redirect)
- `@routes` di blade tidak dibutuhkan untuk Inertia — sudah dihapus
- Form order POST harus via Inertia (`useForm().post()`) bukan `fetch` langsung
- Node.js 22.11 di server ini memberi warning Vite (butuh 22.12+), tapi build tetap sukses — abaikan
- `QUEUE_CONNECTION=database` menyebabkan error saat migrate tanpa tabel `jobs` — sudah diganti `sync`
