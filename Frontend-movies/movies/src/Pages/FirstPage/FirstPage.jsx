import React, { useEffect, useState } from 'react'
import './FirstPage.css'
import {Link} from 'react-router-dom'
import logo from '../../../public/Logo-nobg.png'
import { getRandomMovies, usefetchDataMovies } from '../../fetching_data_movies'
const FirstPage = () => {
    const [RandomMovies,setRandomMovies] = useState([]);
    useEffect(()=>{
        async function FetchData() {
            try {
              const randomNumber = parseInt(Math.random()*100);
              const data = await usefetchDataMovies(randomNumber);
              setRandomMovies(data.results.data);
            } catch (error) {
              console.log("error catching :"+error)
            }
        }
        FetchData();
    },[])


  return ( 
    <>
    <div className='first-page'>
        <div className='left'>
            <img src={logo} width={100} alt="image" />
            <h4>Movie Stream</h4>
        </div>
        <div className='right'>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
            </svg>
        </div>
    </div>
    <div className='content'>

<div className="my-loader">
  <div className="rubiks-cube">
    <div className="face front" style={{backgroundImage:`url(${RandomMovies[0]?.poster_path})`}}>
    </div>

    <div className="face back" style={{backgroundImage:`url(${RandomMovies[1]?.poster_path})`}}>

    </div>
    <div className="face left" style={{backgroundImage:`url(${RandomMovies[2]?.poster_path})`}}>
    </div>

    <div className="face right" style={{backgroundImage:`url(${RandomMovies[3]?.poster_path})`}}>

    </div>
    <div className="face top" style={{backgroundImage:`url(${RandomMovies[4]?.poster_path})`}}>
    </div>
    <div className="face bottom" style={{backgroundImage:`url(${RandomMovies[5]?.poster_path})`}}>
    </div>
  </div>
</div>
    </div>

    <div className='content'>
        <h1>Welcome to Movie Stream watch <br /> and enjoy</h1>
        <div className='buttons'>
            <Link to="/LogIn" className='btn'>Get Started</Link>
            <Link to="/About" className='btn'>Learn more</Link>
        </div>
    </div>
    </>
   
  )
}

export default FirstPage