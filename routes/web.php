<?php

use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PublicController::class, 'home'])->name('home');
Route::get('/layanan', [PublicController::class, 'services'])->name('services');
Route::get('/portofolio', [PublicController::class, 'portfolio'])->name('portfolio');
Route::get('/penyewaan', [PublicController::class, 'rental'])->name('rental');
Route::get('/penyewaan/{equipment}', [PublicController::class, 'rentalDetail'])->name('rental.detail');
Route::get('/pesan', [PublicController::class, 'order'])->name('order');
Route::post('/pesan', [PublicController::class, 'storeOrder'])->name('order.store');
Route::get('/pesan/{code}', [PublicController::class, 'orderSuccess'])->name('order.success');
