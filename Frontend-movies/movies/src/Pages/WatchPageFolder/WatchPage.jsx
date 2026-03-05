import React from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './WatchPage.css'
const WatchPage = () => {
    const [response, setResponse] = useState({});
    const [isLoading, setIsLoading] = useState(true);

    const { id } = useParams();

    const FetchMovie = async (id) => {
        try {
            setIsLoading(true);
            const response = await fetch('http://localhost:3000/api/mData?id=' + id);
            if (response.ok) {
                const data = await response.json()
                console.log(data);
                setResponse(data)
            }
        } catch (e) {
            console.log(e)
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        FetchMovie(id);
    }, [id]);

    return (
        <>
            <div className="page-container">
    <div className="cinema-container">

      <div className="video-wrapper">
        {isLoading ? (
          <div className="loading">Loading...</div>
        ) : (
          <iframe
            src={response?.results?.embed || ''}
            title={response?.results?.meta?.title || 'Movie player'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>

      <div className="info-area">
        <div className="meta-row">
          <h1 className="title">
            {response?.meta?.title ?? 'Loading title...'}
          </h1>

          <div className="badges">
            <span className="badge">
              {response?.meta?.year ?? '—'}
            </span>

            <span className="badge quality">
              {response?.meta?.quality ?? '—'}
            </span>
          </div>
        </div>

        <p className="description">
          {response?.meta?.desc ?? ''}
        </p>
      </div>

    </div>
  </div>
        </>

    );
};

// CSS Styles (Move these to a separate .css or module.css file in production)
const styles = {
    pageContainer: {
        backgroundColor: '#0f0f0f', // Deep dark background
        color: '#fff',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        padding: '20px',
    },
    cinemaContainer: {
        width: '100%',
        maxWidth: '1200px', // Don't let the video get absurdly wide
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    videoWrapper: {
        position: 'relative',
        width: '100%',
        // THIS IS THE KEY: Modern CSS for fixed aspect ratio
        aspectRatio: '16 / 9',
        backgroundColor: '#000', // Placeholder color while loading
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
    },
    iframe: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
    },
    infoArea: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        padding: '0 10px',
    },
    metaRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap', // Prevents breaking on mobile
    },
    title: {
        fontSize: '2rem',
        margin: 0,
        fontWeight: '700',
    },
    badges: {
        display: 'flex',
        gap: '10px',
    },
    badge: {
        padding: '4px 8px',
        backgroundColor: '#333',
        borderRadius: '4px',
        fontSize: '0.9rem',
        fontWeight: '600',
    },
    description: {
        fontSize: '1.1rem',
        lineHeight: '1.6',
        color: '#ccc', // Slightly muted text for readability
        maxWidth: '800px', // Measure: text is hard to read if lines are too long
    }
};

export default WatchPage;