<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreOrderRequest;
use App\Models\Category;
use App\Models\Equipment;
use App\Models\Order;
use App\Models\OrderFile;
use App\Models\Portfolio;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Inertia\Response as InertiaResponse;

class PublicController extends Controller
{
    public function home(): InertiaResponse
    {
        $categories = Category::with('portfolios')->get();
        $portfolios = Portfolio::with('category')->latest()->take(6)->get();
        $equipments = Equipment::where('is_active', true)->latest()->take(4)->get();
        $testimonials = \App\Models\Testimonial::where('is_published', true)->latest()->take(3)->get();

        return Inertia::render('Home', [
            'categories' => $categories,
            'portfolios' => $portfolios,
            'equipments' => $equipments,
            'testimonials' => $testimonials,
        ]);
    }

    public function services(): InertiaResponse
    {
        $categories = Category::where('is_rental', false)->get();
        $portfolios = Portfolio::with('category')->latest()->get();

        return Inertia::render('Services', [
            'categories' => $categories,
            'portfolios' => $portfolios,
        ]);
    }

    public function portfolio(): InertiaResponse
    {
        $portfolios = Portfolio::with('category')->latest()->get();
        $categories = Category::all();

        return Inertia::render('Portfolio', [
            'portfolios' => $portfolios,
            'categories' => $categories,
        ]);
    }

    public function rental(): InertiaResponse
    {
        $equipments = Equipment::where('is_active', true)->get();

        return Inertia::render('Rental', [
            'equipments' => $equipments,
        ]);
    }

    public function rentalDetail(string $slug): InertiaResponse
    {
        $equipment = Equipment::where('slug', $slug)->firstOrFail();

        return Inertia::render('RentalDetail', [
            'equipment' => $equipment,
        ]);
    }

    public function order(): InertiaResponse
    {
        $categories = Category::all();
        $equipments = Equipment::where('is_active', true)->get();
        $maxUploadImageMb = (int) config('app.max_upload_image_mb', 5);
        $maxUploadDocMb = (int) config('app.max_upload_doc_mb', 10);

        return Inertia::render('Order', [
            'categories' => $categories,
            'equipments' => $equipments,
            'maxUploadImageMb' => $maxUploadImageMb,
            'maxUploadDocMb' => $maxUploadDocMb,
            'waTestMode' => (bool) config('app.wa_test_mode', false),
        ]);
    }

    public function storeOrder(StoreOrderRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $request->merge([
            'customer_phone' => '62' . ltrim((string) $validated['customer_phone'], '0'),
        ]);

        $category = Category::find($validated['category_id']);
        $detail = collect($validated['detail'] ?? [])->toArray();

        if ($category?->is_rental && !empty($validated['rentals'])) {
            foreach ($validated['rentals'] as $rental) {
                $detail[] = [
                    'eq_id' => $rental['eq_id'],
                    'date_start' => $rental['date_start'],
                    'date_end' => $rental['date_end'],
                    'qty' => (int) ($rental['qty'] ?? 1),
                ];
            }
        }

        $files = collect($request->file('files', []))->filter(function ($file) {
            return $file->isValid();
        });

        $order = Order::create([
            'code' => $this->generateOrderCode(),
            'customer_name' => $validated['customer_name'],
            'customer_phone' => '62' . ltrim((string) $validated['customer_phone'], '0'),
            'category_id' => $validated['category_id'],
            'detail' => $detail,
            'status' => 'pending',
            'terms_accepted' => true,
        ]);

        $order->files()->createMany($files->map(function ($file) {
            $path = $file->store('orders', 'local');
            return [
                'file_url' => $path,
                'file_name' => $file->getClientOriginalName(),
                'mime_type' => $file->getMimeType(),
            ];
        })->values());

        return redirect()->route('order.success', ['code' => $order->code])
            ->with('success', 'Pesanan berhasil dibuat. Silakan konfirmasi via WhatsApp.');
    }

    public function orderSuccess(string $code): InertiaResponse
    {
        $order = Order::where('code', $code)->with('category')->firstOrFail();
        $waTestMode = (bool) config('app.wa_test_mode', false);

        $veztaWa = (string) config('app.vezta_wa_number', '6281234567890');
        $targetNumber = $waTestMode ? $order->customer_phone : $veztaWa;
        $message = "Halo Vezta, saya {$order->customer_name}, kode pesanan {$order->code}";
        $waUrl = 'https://wa.me/' . $targetNumber . '?text=' . urlencode($message);

        return Inertia::render('OrderSuccess', [
            'order' => $order,
            'waUrl' => $waUrl,
            'waTestMode' => $waTestMode,
            'message' => $message,
        ]);
    }

    private function generateOrderCode(): string
    {
        $date = now()->format('Ymd');
        do {
            $random = str_pad((string) random_int(0, 9999), 4, '0', STR_PAD_LEFT);
            $code = "VS-{$date}-{$random}";
            $exists = Order::where('code', $code)->exists();
        } while ($exists);

        return $code;
    }
}
