<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    // Informa ao Laravel que a tabela 'users' não possui colunas created_at e updated_at
    public $timestamps = false;

    protected $fillable = [
        'name',
        'email',
    ];
}
