import React, { useState } from 'react';
import './MovieCard.css';
import { useNavigate } from 'react-router-dom';
import play_icon from '../../assets/play_icon.png';
import { useWatchlist } from '../../context/WatchlistContext';
import { toast } from 'react-toastify';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const [showInfo, setShowInfo] = useState(false);

  const handleWatchlist = (e) => {
    e.stopPropagation();
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
      toast.info('Removed from watchlist');
    } else {
      const movieToAdd = {
        id: movie.id,
        title: movie.title || movie.original_title,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path || movie.poster_path,
        vote_average: movie.vote_average || 0,
        release_date: movie.release_date || movie.year || 'Unknown',
        year: movie.year
      };
      addToWatchlist(movieToAdd);
      toast.success('Added to watchlist!');
    }
  };

  const handleInfoClick = (e) => {
    e.stopPropagation();
    navigate(`/movie/${movie.id}`);
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    navigate(`/player/${movie.id}`);
  };

  const handleCardClick = () => {
    // Click on card goes to movie detail page
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div 
      className="movie-card"
      onClick={handleCardClick}
      onMouseEnter={() => setShowInfo(true)}
      onMouseLeave={() => setShowInfo(false)}
    >
      <img 
        src={movie.poster_path} 
        alt={movie.title}
        className="movie-card-img"
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
      
      {showInfo && (
        <div className="movie-card-overlay">
          <div className="movie-card-info">
            <h4>{movie.title}</h4>
            
            <div className="movie-card-actions">
              <button className="card-btn card-btn-play" onClick={handlePlayClick} title="Play Trailer">
                <img src={play_icon} alt="Play" />
              </button>
              
              <button 
                className="card-btn card-btn-add"
                onClick={handleWatchlist}
                title={isInWatchlist(movie.id) ? "Remove from Watchlist" : "Add to Watchlist"}
              >
                {isInWatchlist(movie.id) ? '✓' : '+'}
              </button>
              
              <button className="card-btn card-btn-info" onClick={handleInfoClick} title="More Info">
                <span>ⓘ</span>
              </button>
            </div>
            
            {movie.vote_average > 0 && (
              <div className="movie-card-rating">
                ⭐ {movie.vote_average}/10
              </div>
            )}
          </div>
        </div>
      )}
      
      <p className="movie-card-title">{movie.title}</p>
    </div>
  );
};

export default MovieCard;