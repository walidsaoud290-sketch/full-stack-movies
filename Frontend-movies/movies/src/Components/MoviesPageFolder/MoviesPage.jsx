// MoviesPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usefetchDataMovies } from '../../fetching_data_movies';
import Loading from '../../Pages/LoadingFolder/Loading';
import Card from '../../Pages/Card/Card';
import '../../Pages/HomePage/Home.css';
const MoviesPage = () => {
  const { page } = useParams(); // Récupère le numéro de page de l'URL
  const navigate = useNavigate();
  const [dataMovies, setDataMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const pageNumber = parseInt(page) || 1;

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const data = await usefetchDataMovies(pageNumber);
        setDataMovies(data.results.data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [pageNumber]);

  const nextPage = () => {
    navigate(`/movies/page:${pageNumber + 1}`);
  };

  const previousPage = () => {
    if (pageNumber > 1) {
      navigate(`/movies/page:${pageNumber - 1}`);
    }
  };

  const goToPage = (pageNum) => {
    navigate(`/movies/page:${pageNum}`);
  };

  return (
    <div className='home-content'>
      <h3 className='text-center'>Movies - Page {pageNumber}</h3>
      
      {isLoading ? <Loading /> : (
        <div className='all-movies row'>
          <div className='movies-grid g-3'>
            {dataMovies?.map((moveItem) => (
              <Card key={moveItem.id} movies={moveItem} />
            ))}
          </div>
        </div>
      )}
      
      <nav aria-label="Page navigation example">
        <ul className="pagination">
          <li className="page-item" onClick={previousPage}>
            <Link className="page-link" to="#">Previous</Link>
          </li>
          <li className="page-item" onClick={() => goToPage(1)}>
            <Link className="page-link" to="#">1</Link>
          </li>
          <li className="page-item" onClick={() => goToPage(2)}>
            <Link className="page-link" to="#">2</Link>
          </li>
          <li className="page-item" onClick={() => goToPage(3)}>
            <Link className="page-link" to="#">3</Link>
          </li>
          <li className="page-item" onClick={nextPage}>
            <Link className="page-link" to="#">Next</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default MoviesPage;