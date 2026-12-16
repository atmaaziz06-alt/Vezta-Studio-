<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderFile extends Model
{
    protected $table = 'order_files';

    protected $fillable = [
        'order_id',
        'file_url',
        'file_name',
        'mime_type',
    ];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
