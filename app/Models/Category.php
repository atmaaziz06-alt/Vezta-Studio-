<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $fillable = ['name', 'slug', 'description', 'is_rental'];

    public function portfolios()
    {
        return $this->hasMany(Portfolio::class);
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
