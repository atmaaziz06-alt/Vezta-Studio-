<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $maxImgMb = (int) config('app.max_upload_image_mb', 5);
        $maxDocMb = (int) config('app.max_upload_doc_mb', 10);

        return [
            'customer_name' => ['required', 'string', 'max:100'],
            'customer_phone' => ['required', 'regex:/^\+62\d{9,13}$|^\d{9,13}$/'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'detail' => ['nullable', 'array'],
            'rentals' => ['nullable', 'array'],
            'rentals.*.eq_id' => ['required_with:rentals', 'integer', 'exists:equipments,id'],
            'rentals.*.date_start' => ['required_with:rentals', 'date'],
            'rentals.*.date_end' => ['required_with:rentals', 'date', 'after_or_equal:rentals.*.date_start'],
            'rentals.*.qty' => ['nullable', 'integer', 'min:1'],
            'terms_accepted' => ['required', 'accepted'],
            'files' => ['nullable', 'array', 'max:5'],
            'files.*' => [
                'file',
                \Illuminate\Validation\Rules\File::types(['jpg', 'jpeg', 'png', 'webp', 'pdf', 'docx', 'pptx'])->max(
                    $maxImgMb + $maxDocMb
                ),
            ],
        ];
    }

    public function messages(): array
    {
        $maxImgMb = (int) config('app.max_upload_image_mb', 5);
        $maxDocMb = (int) config('app.max_upload_doc_mb', 10);

        return [
            'customer_phone.regex' => 'Nomor telepon tidak valid. Gunakan format +62 atau 08xxxxxxxxx.',
            'customer_name.required' => 'Nama wajib diisi.',
            'category_id.required' => 'Kategori wajib dipilih.',
            'category_id.exists' => 'Kategori tidak valid.',
            'terms_accepted.required' => 'Anda harus menyetujui Terms of Service.',
            'terms_accepted.accepted' => 'Anda harus menyetujui Terms of Service.',
            'files.max' => 'Maksimal 5 berkas.',
            'files.*.max' => "Ukuran file maksimal: gambar {$maxImgMb}MB, dokumen {$maxDocMb}MB.",
            'rentals.*.date_start.required_with:rentals' => 'Tanggal mulai sewa wajib diisi.',
            'rentals.*.date_end.required_with:rentals' => 'Tanggal selesai sewa wajib diisi.',
            'rentals.*.date_end.after_or_equal:rentals.*.date_start' => 'Tanggal selesai harus setelah atau sama dengan tanggal mulai.',
        ];
    }
}
