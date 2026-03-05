<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class MovieModel extends Model
{
    use HasFactory,Notifiable;
    
    protected $table="movies";

    // si le primary key n'est pas "id", il faut le specifier
    protected $primaryKey = "movie_id";
    public $incrementing = false;
    protected $keyType = "string";

    protected $fillable = [
        'movie_id',
        'title',
        'image',
        'user_id'
    ];

}
