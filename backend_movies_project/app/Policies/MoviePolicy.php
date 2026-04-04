<?php

namespace App\Policies;

use App\Models\MovieModel;
use App\Models\User;
use Illuminate\Auth\Access\Response;
use Tymon\JWTAuth\Facades\JWTAuth;

class MoviePolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return false;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, MovieModel $movieModel): bool
    {
         return  $user->id===$movieModel->user_id;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, MovieModel $movieModel): bool
    {
        return  $user->id===$movieModel->user_id;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, MovieModel $movieModel): bool
    {
         return  $user->id===$movieModel->user_id;
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, MovieModel $movieModel): bool
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, MovieModel $movieModel): bool
    {
        return $user->id===$movieModel->id;
    }
}
