import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { fetchData, getRandomMovies, usefetchDataMovies } from '../../fetching_data_movies';
import Card from '../Card/Card';
import { context } from '../../App';
import CardTrending from '../CardTrendingFolder/CardTrending';
import {useDebounce} from 'react-use'
import Loading from '../LoadingFolder/Loading';
import { Link, Navigate, useNavigate } from 'react-router-dom';
const Home = () => {
    const navigate = useNavigate();
    const [dataMovies,setDataMovies] = useState([]);
    const [query,setQuery] = useState('');
    const [trendingMovies,setTrendingMovies]=useState([]);
    const [isLoading,setIsLoading] = useState(false);

    const [page,setPage] = useState(parseInt(Math.random()*100));

    const nextPage =()=>{
        navigate("/movies/page/"+ (page+1));
        setPage(prev=>prev+1)
    }

    const previousPage = ()=>{
        if(page>1){
            navigate("/movies/page/"+(page-1))
            setPage(prev=>prev-1);
        }
        else{
            navigate("/movies/page/1");
        }
    }

    async function loadData(page=1) {
            try {
                setIsLoading(true)
                const data = await usefetchDataMovies(page);
                setDataMovies(data.results.data);
            } catch (error) {
                console.log(error)
            }finally{
                setIsLoading(false)
            }
    }

    async function SearchdataFetching() {
            try {
                setIsLoading(true)
                if(query){
                    
                    const api = await usefetchDataMovies(query);
                    setDataMovies(api.results);
                }else{
                    loadData();
                }
            } catch (error) {
                console.log("error query :"+error)
            }finally{
                setIsLoading(false)            }
            
        }
        useEffect( ()=>{
            async function fetching(){
                try {
                    const api = await fetchData();
                } catch (error) {   
                    console.log(error)
                }finally{
                    
                }
            }
            fetching();
        }        
        ,[])

    useEffect(()=>{
        loadData(page);
    },[page]);
    
useEffect(()=>{
    navigate(`/movies/home?page=${page}`);
},[page,navigate])

    useEffect(() => {
  if (Array.isArray(dataMovies) && dataMovies.length > 0) {
    const randomMovies = getRandomMovies(dataMovies, 10);
    setTrendingMovies(randomMovies);
  }
}, [dataMovies]);


useDebounce(()=>{
    SearchdataFetching();
},1000,[query])
  

  return (
    <div className='home-content'>
        <div className='head'>
            <h3 className='text-center'>Welcome to the new world</h3>
<div className="searchbar">
    <div className="searchbar-wrapper">
        <div className="searchbar-left">
            <div className="search-icon-wrapper">
                <span className="search-icon searchbar-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z">
                        </path>
                    </svg>
                </span>
            </div>
        </div>
        <div className="searchbar-center">
            <div className="searchbar-input-spacer"></div>

            <input onChange={e=>setQuery(e.target.value)} type="text" className="searchbar-input" maxLength="2048" name="q" autoCapitalize="off" autoComplete="off" title="Search" role="combobox" placeholder="Search MovieStream" />
        </div>

        <div className="searchbar-right">
            <svg className="voice-search" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path fill="#4285f4" d="m12 15c1.66 0 3-1.31 3-2.97v-7.02c0-1.66-1.34-3.01-3-3.01s-3 1.34-3 3.01v7.02c0 1.66 1.34 2.97 3 2.97z">
                </path>
                <path fill="#34a853" d="m11 18.08h2v3.92h-2z"></path>
                <path fill="#fbbc05" d="m7.05 16.87c-1.27-1.33-2.05-2.83-2.05-4.87h2c0 1.45 0.56 2.42 1.47 3.38v0.32l-1.15 1.18z">
                </path>
                <path fill="#ea4335" d="m12 16.93a4.97 5.25 0 0 1 -3.54 -1.55l-1.41 1.49c1.26 1.34 3.02 2.13 4.95 2.13 3.87 0 6.99-2.92 6.99-7h-1.99c0 2.92-2.24 4.93-5 4.93z">
                </path>
            </svg>
        </div>
    </div>
</div><br />
        </div>
        {isLoading ? <Loading /> :<>
        <div className='trending-movies'>
            <h4 className='text-center'>Trending Movies :</h4>
            <CardTrending movies={trendingMovies}/>
        </div>
        <div className='all-movies row'>
            <h1>all movies :</h1><br />
            <div className='movies-grid  g-3 '>
{dataMovies?.map((moveItem,idx)=>{
                return <>
                    <Card key={moveItem.id} movies={moveItem}/>
                </>
                
            })}
            </div>
            
        </div>
        </>}
            <nav aria-label="Page navigation example">
        <ul className="pagination">
          <li className="page-item" onClick={previousPage}>
            <Link className="page-link" to={`/movies/page:${page - 1}`}>Previous</Link>
          </li>
          <li className="page-item" onClick={() => setPage(1)}>
            <Link className="page-link" to="/movies/page:1">1</Link>
          </li>
          <li className="page-item" onClick={() => setPage(2)}>
            <Link className="page-link" to="/movies/page:2">2</Link>
          </li>
          <li className="page-item" onClick={() => setPage(3)}>
            <Link className="page-link" to="/movies/page:3">3</Link>
          </li>
          <li className="page-item" onClick={nextPage}>
            <Link className="page-link" to={`/movies/page:${page + 1}`}>Next</Link>
          </li>
        </ul>
      </nav>

    </div>
  )
}

export default Home