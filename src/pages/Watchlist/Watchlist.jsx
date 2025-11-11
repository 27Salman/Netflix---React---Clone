import React from 'react';
import './Watchlist.css';
import { useNavigate } from 'react-router-dom';
import { useWatchlist } from '../../context/WatchlistContext';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { toast } from 'react-toastify';

const Watchlist = () => {
  const navigate = useNavigate();
  const { watchlist, removeFromWatchlist, loading } = useWatchlist();

  const handleRemove = (movieId, movieTitle) => {
    removeFromWatchlist(movieId);
    toast.info(`Removed "${movieTitle}" from watchlist`);
  };

  if (loading) {
    return (
      <div className="watchlist-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="watchlist-page">
      <Navbar />
      
      <div className="watchlist-container">
        <h1>My Watchlist</h1>
        
        {watchlist.length === 0 ? (
          <div className="empty-watchlist">
            <div className="empty-content">
              <h2>Your watchlist is empty</h2>
              <p>Add movies to your watchlist to watch them later</p>
              <button className="browse-btn" onClick={() => navigate('/')}>
                Browse Movies
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="watchlist-count">
              {watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'} in your watchlist
            </div>
            
            <div className="watchlist-grid">
              {watchlist.map(movie => (
                <div key={movie.id} className="watchlist-card">
                  <div 
                    className="watchlist-card-image"
                    onClick={() => navigate(`/movie/${movie.id}`)}
                  >
                    <img 
                      src={movie.poster_path || movie.backdrop_path}
                      alt={movie.title}
                      onError={(e) => {
                        console.error('Image failed to load:', e.target.src);
                        e.target.src = 'https://via.placeholder.com/300x450/1a1a1a/666666?text=No+Image';
                      }}
                    />
                    <div className="watchlist-card-overlay">
                      <button className="play-btn">▶ View Details</button>
                    </div>
                  </div>
                  
                  <div className="watchlist-card-info">
                    <h3 onClick={() => navigate(`/movie/${movie.id}`)}>{movie.title}</h3>
                    <div className="watchlist-card-meta">
                      {movie.vote_average > 0 && (
                        <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
                      )}
                      {movie.release_date && (
                        <span className="year">
                          {typeof movie.release_date === 'string' 
                            ? movie.release_date.slice(0, 4) 
                            : movie.year || 'N/A'}
                        </span>
                      )}
                    </div>
                    
                    <button 
                      className="remove-btn"
                      onClick={() => handleRemove(movie.id, movie.title)}
                    >
                      ✕ Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default Watchlist;