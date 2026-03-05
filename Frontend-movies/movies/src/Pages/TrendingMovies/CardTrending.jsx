import React from 'react'
import './CardTrending.css'
const CardTrending = ({image}) => {
  return (
    <section class="carousel">
      <div
            class="carousel__snapper"
            style={`background-image:url(${image})`}
      >
        <img src={image} alt="" />
      </div>
     {/*  <ol class="carousel__viewport">
        <li class="carousel__slide">
          <div
            class="carousel__snapper"
            style="background-image: url('1.jpg')"
          ></div>
        </li>
        <li class="carousel__slide">
          <div
            class="carousel__snapper"
            style="background-image: url('2.jpg')"
          ></div>
        </li>
        <li class="carousel__slide">
          <div
            class="carousel__snapper"
            style="background-image: url('3.jpg')"
          ></div>
        </li>
        <li class="carousel__slide">
          <div
            class="carousel__snapper"
            style="background-image: url('4.jpg')"
          ></div>
        </li>
        <li class="carousel__slide">
          <div
            class="carousel__snapper"
            style="background-image: url('5.jpg')"
          ></div>
        </li>
        <li class="carousel__slide">
          <div
            class="carousel__snapper"
            style="background-image: url('6.jpg')"
          ></div>
        </li>
        <li class="carousel__slide">
          <div
            class="carousel__snapper"
            style="background-image: url('7.jpg')"
          ></div> 
        </li>
      </ol> */}
    </section>
  )
}

export default CardTrending