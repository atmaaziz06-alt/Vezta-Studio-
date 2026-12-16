<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Admin extends Authenticatable
{
    protected $table = 'admins';

    protected $fillable = ['name', 'email', 'password', 'must_change_password'];

    protected $hidden = ['password'];

    protected function casts(): array
    {
        return [
            'must_change_password' => 'boolean',
        ];
    }
}
