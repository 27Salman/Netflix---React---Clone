import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import { fetchMoviesByCategory } from '../../services/omdbService'
import MovieCard from '../MovieCard/MovieCard'

const TitleCards = ({title, category}) => {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const cardsRef = useRef();

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }
  
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const category_key = category ? category : "now_playing";
        console.log('Fetching movies for category:', category_key);
        
        const movies = await fetchMoviesByCategory(category_key);
        
        console.log('Movies fetched:', movies.length);
        
        if (movies && movies.length > 0) {
          setApiData(movies);
        } else {
          setError('No movies found');
        }
      } catch (err) {
        console.error('Error fetching movies:', err);
        setError('Failed to load movies. Please check your OMDb API key.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();

    const currentRef = cardsRef.current;
    if (currentRef) {
      currentRef.addEventListener('wheel', handleWheel);
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener('wheel', handleWheel);
      }
    };
  }, [category]);

  if (loading) {
    return (
      <div className='tittle-cards'>
        <h2>{title ? title : "Popular on Netflix"}</h2>
        <div className="card-list">
          <div style={{padding: '20px', display: 'flex', gap: '10px'}}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{
                width: '240px', 
                height: '360px', 
                background: '#333', 
                borderRadius: '4px',
                animation: 'pulse 1.5s infinite'
              }}></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='tittle-cards'>
        <h2>{title ? title : "Popular on Netflix"}</h2>
        <div className="card-list">
          <p style={{color: '#ff6b6b', padding: '20px'}}>{error}</p>
        </div>
      </div>
    );
  }

  if (apiData.length === 0) {
    return (
      <div className='tittle-cards'>
        <h2>{title ? title : "Popular on Netflix"}</h2>
        <div className="card-list">
          <p style={{color: '#999', padding: '20px'}}>No movies available</p>
        </div>
      </div>
    );
  }

  return (
    <div className='tittle-cards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((movie) => {
          if (!movie.poster_path) return null;
          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  )
}

export default TitleCards