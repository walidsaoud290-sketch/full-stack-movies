<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use App\Models\MovieModel;
use App\Policies\MoviePolicy;


class AuthServiceProvider extends ServiceProvider
{
    
    protected $policies = [
        MovieModel::class => MoviePolicy::class,
    ];

    public function boot(): void
    {
        $this->registerPolicies();
    }
}
