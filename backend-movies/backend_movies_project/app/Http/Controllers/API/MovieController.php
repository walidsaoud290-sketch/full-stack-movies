<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\MovieModel;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;

class MovieController extends Controller
{
    use AuthorizesRequests;
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = JWTAuth::parseToken()->authenticate();
        if(!$user){
            return response()->json([
                "status"=>false,
                "message"=>"invalid token for the user"
            ]);
        }
        $movies = MovieModel::where("user_id",$user->id)->get();
        if(!$movies){
            return response()->json([
                "status"=>false,
                "message"=>"Empty Favorite movies"
            ]);
        }

        return response()->json([
            "status"=>true,
            "data"=>$movies,
            "user"=>$user
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $user = JWTAuth::parseToken()->authenticate();
            if(!$user){
            return response()->json([
                "status"=>false,
                "message"=>"User is not authenticated"
            ]);
        }
        $credentials = [
            "movie_id"=>$request->id,
            "title"=>$request->title,
            "image"=>$request->poster_path,
            "user_id"=>$user->id
        ];
       $this->authorize('create',MovieModel::class);
      MovieModel::create($credentials); 
        return response()->json([
            "status"=>true,
        ]);
        } catch (\Throwable $th) {
            throw $th;
        }
        
    }

    /**
     * Display the specified resource.
     */
    public function show(MovieModel $movieModel){
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(MovieModel $movieModel)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, MovieModel $movieModel)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
{   

    try {
        // Récupère l'utilisateur connecté depuis le token JWT
        $user = JWTAuth::parseToken()->authenticate();

        if(!$user){
            return response()->json([
                "status"=>false,
                "message"=>"User is not authenticated"
            ]);
        }
        $movie = MovieModel::where('movie_id', $id)
            ->where('user_id', $user->id)
            ->first();

        if (!$movie) {
            return response()->json([
                'status' => false,
                'movie_id' => $id,
                'message' => 'Film introuvable ou accès refusé'
            ], 403);
        }
        
        $this->authorize('delete',$movie);
 
        $movie->delete();

        return response()->json([
            'status' => true,
            'message' => 'Film supprimé avec succès'
        ]);

    } catch (\Tymon\JWTAuth\Exceptions\TokenExpiredException $e) {
        return response()->json(['error' => 'Token expiré'], 401);
    } catch (\Tymon\JWTAuth\Exceptions\TokenInvalidException $e) {
        return response()->json(['error' => 'Token invalide'], 401);
    } catch (\Tymon\JWTAuth\Exceptions\JWTException $e) {
        return response()->json(['error' => 'Token non fourni'], 401);
    } catch (\Exception $e) {
        // Capture toute autre erreur
        return response()->json([
        'error' => $e->getMessage(),
        'line' => $e->getLine(),
        'file' => $e->getFile()
    ], 500);
    }
}
}
