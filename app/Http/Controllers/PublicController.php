<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Equipment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PublicController extends Controller
{
    public function home(): InertiaResponse
    {
        $data = Cache::remember('public.home.data', 600, function () {
            return [
                'categories' => Category::select('id', 'name', 'description', 'is_rental')->get(),
                'equipments' => Equipment::where('is_active', true)->select('id', 'name')->latest()->take(4)->get(),
            ];
        });

        return Inertia::render('Home', [
            'categories' => $data['categories'],
            'portfolios' => [],
            'equipments' => $data['equipments'],
        ]);
    }

    public function portfolio(): InertiaResponse
    {
        return Inertia::render('Portfolio');
    }

    public function katalog(Request $request): InertiaResponse
    {
        return Inertia::render('Katalog', [
            'katalog' => config('katalog', []),
            'category' => $request->query('category'),
        ]);
    }

    public function tentang(): InertiaResponse
    {
        return Inertia::render('About');
    }
}
