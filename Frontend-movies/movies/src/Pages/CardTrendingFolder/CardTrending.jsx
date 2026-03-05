import React, { useState, useEffect } from 'react';
import './CardTrending.css'; // Ensure your CSS is in this file



const AchievementCarousel = ({movies}) => {

 // https://img.cdno.my.id/thumb/w_312/h_468/${movies.id}.jpg

 const getImage = (id)=>{
    return `https://img.cdno.my.id/thumb/w_312/h_468/${id}.jpg`;
 }

  const [activeIndex, setActiveIndex] = useState(0);
  const total = movies.length;

  // Handlers for Navigation
  const next = () => setActiveIndex((prev) => (prev + 1) % total);
  const prev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  // Keyboard Support

useEffect(() => {
  if (total === 0) return;

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % total);
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [total]);
  // Helper to determine CSS class based on circular offset
  const getPositionClass = (index) => {
    let offset = index - activeIndex;
    if (offset > Math.floor(total / 2)) offset -= total;
    if (offset < -Math.floor(total / 2)) offset += total;

    if (offset === 0) return "active";
    if (offset === -1) return "left";
    if (offset === 1) return "right";
    if (offset < -1) return "far-left";
    if (offset > 1) return "far-right";
    return "hidden";
  };

  return (
    <div className="carousel-container">
      <div className="carousel-stage">
        {movies.map((item, index) => (
          <div
            key={item.id}
            className={`carousel-card ${getPositionClass(index)}`}
            onClick={() => setActiveIndex(index)}
          >
            <div 
              className="card-image" 
              style={{ backgroundImage: `url(${getImage(item.id)})` }}
            />
            <div className="card-content">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-controls">
        <button onClick={prev} className="nav-btn">‹</button>

        <div className="pagination-indicators">
          {movies.map((_, index) => (
            <div
              key={index}
              className={`dot ${index === activeIndex ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <button onClick={next} className="nav-btn">›</button>
      </div>
    </div>
  );
};

export default AchievementCarousel;