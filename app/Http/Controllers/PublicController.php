<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Equipment;
use App\Models\Portfolio;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PublicController extends Controller
{
    public function home(): InertiaResponse
    {
        $categories = Category::with('portfolios')->get();
        $portfolios = Portfolio::with('category')->latest()->take(6)->get();
        $equipments = Equipment::where('is_active', true)->latest()->take(4)->get();

        return Inertia::render('Home', [
            'categories' => $categories,
            'portfolios' => $portfolios,
            'equipments' => $equipments,
        ]);
    }

    public function portfolio(): InertiaResponse
    {
        $portfolios = Portfolio::latest()->get();

        return Inertia::render('Portfolio', [
            'portfolios' => $portfolios,
        ]);
    }

    public function katalog(\Illuminate\Http\Request $request): InertiaResponse
    {
        $katalog = config('katalog', []);
        $category = $request->query('category');

        return Inertia::render('Katalog', [
            'katalog' => $katalog,
            'category' => $category,
        ]);
    }

    public function tentang(): InertiaResponse
    {
        return Inertia::render('About');
    }
}
