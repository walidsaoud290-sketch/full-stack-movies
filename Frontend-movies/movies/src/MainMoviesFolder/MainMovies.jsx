import React from 'react'
import './MainMovies.css'
import NavBar from '../Pages/NavBarFolder/NavBar'
import { Outlet } from 'react-router-dom'
import Nav from '../Components/NavFolder/Nav'
import PDFToImage from './PdfFolder/PDF'
const MainMovies = () => {
  return (
    <>
    <PDFToImage />
{/*   <PDFToImage /> */}
    <div className=' nav-container  '>
      <NavBar />
    </div>

  
        <div className='content '>
            <Outlet />
        </div>
    </>
  )
}

export default MainMovies