import React, { useEffect, useState } from 'react';
import './Favorites.css';
import { useDeleteFetch, useGetFetch } from '../../Formulaires/Fetching_backend';
import Loading from '../LoadingFolder/Loading';
import Card from '../Card/Card';
import { Link } from 'react-router-dom';

const Favorites = () => {
    const [favoriteMovies, setFavoriteMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // Fonction pour obtenir l'URL de l'image (identique à celle dans Card)
    const getImageUrl = (movieId) => {
        return `https://img.cdno.my.id/thumb/w_312/h_468/${movieId}.jpg`;
    };

    const handleDelete = async (id) => {
        try {
            const api = await useDeleteFetch(id);
            console.log(api);
            setFavoriteMovies(prev => prev.filter(movie => movie.id !== id));
        } catch (error) {
            console.log("error delete : " + error);
        }
    };

    const fetchingData = async () => {
        try {
            setIsLoading(true);
            const response = await useGetFetch();
            console.log("Favorites data:", response);
            
            // Vérifiez la structure des données reçues
            if (response && response.data) {
                setFavoriteMovies(response.data);
            } else if (Array.isArray(response)) {
                setFavoriteMovies(response);
            }
        } catch (error) {
            console.log("error Get :" + error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchingData();
    }, []);

    return (
        <div className="favorites-container">
            <h2 className="text-center mb-4">My Favorite Movies</h2>
            
            {favoriteMovies.length === 0 && !isLoading && (
                <p className="text-danger text-center">Empty favorite list</p>
            )}
            
            {isLoading ? (
                <Loading />
            ) : (
                <div className="movies-grid">
                    {favoriteMovies.map((movie) => {
                        // Assurez-vous que l'objet movie a la bonne structure
                        // Si ce n'est pas le cas, créez un objet compatible avec Card
                        const movieForCard = {
                            id: movie.id,
                            title: movie.title || movie.name || "Unknown Title",
                            // Ajoutez d'autres propriétés si nécessaire
                        };

                        return (
                            <div className="card movie-card" key={movie.id}>
                                <label 
                                    className="container" 
                                    onClick={(e) => { 
                                        e.stopPropagation(); 
                                        handleDelete(movie.id);
                                    }}
                                >
                                    <input
                                        type="checkbox"
                                        checked={true}
                                        onChange={(e) => {
                                            const checked = e.target.checked;
                                            if (!checked) {
                                                handleDelete(movie.id);
                                            }
                                        }}
                                    />
                                    <svg className="save-regular" viewBox="0 0 384 512">
                                        <path d="M0 48C0 21.5 21.5 0 48 0l0 48V441.4l130.1-92.9c8.3-6 19.6-6 27.9 0L336 441.4V48H48V0H336c26.5 0 48 21.5 48 48V488c0 9-5 17.2-13 21.3s-17.6 3.4-24.9-1.8L192 397.5 37.9 507.5c-7.3 5.2-16.9 5.9-24.9 1.8S0 497 0 488V48z"/>
                                    </svg>
                                    <svg className="save-solid" viewBox="0 0 384 512">
                                        <path d="M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z"/>
                                    </svg>
                                </label>

                                {/* Link only on image/content */}
                                <Link to={`/movie/${movie.id}`} className="card-link">
                                    <img 
                                        src={getImageUrl(movie.id)} 
                                        className="card-glow" 
                                        alt={movie.title || movie.name} 
                                    />
                                    <img 
                                        src={getImageUrl(movie.id)} 
                                        className="card-img" 
                                        alt={movie.title || movie.name} 
                                    />
                                    <div className="card-gradient"></div>
                                    <div className="card-body">
                                        <h5 className="card-title">{movie.title || movie.name}</h5>
                                    </div>
                                </Link>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default Favorites;