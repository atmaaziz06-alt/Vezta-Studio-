<?php

use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PublicController::class, 'home'])->name('home');
Route::get('/layanan', function () {
    return redirect()->route('katalog');
})->name('services');
Route::get('/layanan/katalog', [PublicController::class, 'katalog'])->name('katalog');
Route::get('/portofolio', [PublicController::class, 'portfolio'])->name('portfolio');
Route::get('/tentang', [PublicController::class, 'tentang'])->name('about');

// Halaman pesan & penyewaan dihapus (revisi) — dialihkan ke katalog
Route::get('/pesan', function () {
    return redirect()->route('katalog');
})->name('pesan');
Route::get('/penyewaan', function () {
    return redirect()->route('katalog', ['category' => 'sewa']);
})->name('penyewaan');
