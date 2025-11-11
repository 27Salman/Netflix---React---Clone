import React, { useEffect, useState } from 'react';
import './MovieDetail.css';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import { useWatchlist } from '../../context/WatchlistContext';
import { toast } from 'react-toastify';
import play_icon from '../../assets/play_icon.png';
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import { fetchMovieDetails } from '../../services/omdbService';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      try {
        const movieData = await fetchMovieDetails(id);
        setMovie(movieData);
      } catch (error) {
        console.error('Error fetching movie details:', error);
        toast.error('Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const handleWatchlist = () => {
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
      toast.info('Removed from watchlist');
    } else {
      const success = addToWatchlist({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date
      });
      if (success) {
        toast.success('Added to watchlist!');
      }
    }
  };

  if (loading) {
    return (
      <div className="movie-detail-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="movie-detail">
        <Navbar />
        <div className="movie-detail-error">
          <h2>Movie not found</h2>
          <button onClick={() => navigate('/')}>Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <Navbar />
      
      <div 
        className="movie-detail-hero"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9) 50%, rgba(0,0,0,0.5)), url(${movie.poster_path})`
        }}
      >
        <img 
          src={back_arrow_icon} 
          alt="Back" 
          className="back-button"
          onClick={() => navigate(-1)}
        />
        
        <div className="movie-detail-content">
          <div className="movie-poster">
            <img 
              src={movie.poster_path} 
              alt={movie.title}
            />
          </div>

          <div className="movie-info">
            <h1>{movie.title}</h1>
            
            <div className="movie-meta">
              <span className="rating">⭐ {movie.vote_average}/10</span>
              {movie.year && <span>{movie.year}</span>}
              {movie.runtime > 0 && <span>{movie.runtime} min</span>}
              {movie.rated && <span className="rated-badge">{movie.rated}</span>}
            </div>

            <div className="movie-genres">
              {movie.genres.map(genre => (
                <span key={genre.id} className="genre-tag">{genre.name}</span>
              ))}
            </div>

            <p className="movie-overview">{movie.overview}</p>

            <div className="movie-actions">
              <button className="btn-play" onClick={() => navigate(`/player/${id}`)}>
                <img src={play_icon} alt="Play" />
                Play Trailer
              </button>
              
              <button 
                className={`btn-watchlist ${isInWatchlist(movie.id) ? 'in-watchlist' : ''}`}
                onClick={handleWatchlist}
              >
                {isInWatchlist(movie.id) ? '✓ In Watchlist' : '+ Add to Watchlist'}
              </button>
            </div>

            {movie.tagline && (
              <p className="movie-tagline">"{movie.tagline}"</p>
            )}

            <div className="movie-details-grid">
              {movie.director && (
                <div className="detail-item">
                  <strong>Director:</strong> {movie.director}
                </div>
              )}
              {movie.actors && movie.actors.length > 0 && (
                <div className="detail-item">
                  <strong>Cast:</strong> {movie.actors.join(', ')}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;