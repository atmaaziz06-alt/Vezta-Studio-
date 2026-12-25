<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PublicController extends Controller
{
    public function home(): InertiaResponse
    {
        return Inertia::render('Home');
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
