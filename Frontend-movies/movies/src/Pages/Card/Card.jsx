import React, { useEffect, useState } from 'react';
import './Card.css';
import { Link } from 'react-router-dom';
import { useDeleteFetch, usePostFetch } from '../../Formulaires/Fetching_backend';

const Card = ({ movies }) => {
  const [isChecked, setIsChecked] = useState(false);
  const poster_path = `https://img.cdno.my.id/thumb/w_312/h_468/${movies.id}.jpg`;

  const fetchSavingMovies = async(movie)=>{
    try {
      const response = isChecked ? await useDeleteFetch(movie.id): await usePostFetch("/movie",movie);
      console.log(response)
    } catch (error) { 
        console.log("error :"+error.response)
    }
  }

  const handleSave = (movie, checked) => {
    fetchSavingMovies(movie);
  };

  return (
    <div className="card movie-card" key={movies.id}>

      <label className="container" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => {
            const checked = e.target.checked;
            setIsChecked(checked);
            handleSave(movies, checked);
          }}
        />

        <svg className="save-regular" viewBox="0 0 384 512">
          <path d="M0 48C0 21.5 21.5 0 48 0l0 48V441.4l130.1-92.9c8.3-6 19.6-6 27.9 0L336 441.4V48H48V0H336c26.5 0 48 21.5 48 48V488c0 9-5 17.2-13 21.3s-17.6 3.4-24.9-1.8L192 397.5 37.9 507.5c-7.3 5.2-16.9 5.9-24.9 1.8S0 497 0 488V48z"/>
        </svg>

        <svg className="save-solid" viewBox="0 0 384 512">
          <path d="M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z"/>
        </svg>
      </label>

      {/* 🔹 Link only on image/content */}
      <Link to={`/movies/movie/${movies.id}`} className="card-link">
        <img src={poster_path} className="card-glow" alt="" />
        <img src={poster_path} className="card-img" alt={movies.title} />
        <div className="card-gradient"></div>
        <div className="card-body">
          <h5 className="card-title">{movies.title}</h5>
        </div>
      </Link>

    </div>
  );
};

export default Card;
