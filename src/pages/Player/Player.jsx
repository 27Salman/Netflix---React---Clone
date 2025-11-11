import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
import { getTrailerKey, fetchMovieDetails } from '../../services/omdbService'

const Player = () => {
  const {id} = useParams();
  const navigate = useNavigate();

  const [videoData, setVideoData] = useState({
    name: '',
    key: '',
    published_at: '',
    type: 'Trailer'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideoData = async () => {
      setLoading(true);
      try {
        // Get trailer key from our mapping
        const trailerKey = getTrailerKey(id);
        
        // Fetch movie details for title
        const movieDetails = await fetchMovieDetails(id);
        
        setVideoData({
          name: `${movieDetails.title} - Official Trailer`,
          key: trailerKey,
          published_at: movieDetails.release_date,
          type: 'Trailer'
        });
      } catch (error) {
        console.error('Error loading trailer:', error);
        // Use a default trailer if movie not found
        setVideoData({
          name: 'Movie Trailer',
          key: 'dQw4w9WgXcQ',
          published_at: new Date().toISOString(),
          type: 'Trailer'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchVideoData();
  }, [id]);

  if (loading) {
    return (
      <div className="player">
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="" onClick={() => {navigate(-1)}}/>
      <iframe 
        width='90%' 
        height='90%' 
        src={`https://www.youtube.com/embed/${videoData.key}`}
        title='trailer' 
        frameBorder='0' 
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{videoData.published_at}</p>
        <p>{videoData.name}</p>
        <p>{videoData.type}</p>
      </div>
    </div>
  )
}

export default Player