// OMDb API Service
const OMDB_API_KEY = '2a99b41e'; // Your API key

// Popular movie IMDb IDs for different categories
const movieCategories = {
  now_playing: [
    'tt15398776', // Oppenheimer
    'tt9362722',  // Spider-Man: Across the Spider-Verse
    'tt6791350',  // Guardians of the Galaxy Vol. 3
    'tt1745960',  // Top Gun: Maverick
    'tt10366206', // John Wick: Chapter 4
    'tt10298810', // The Hunger Games: The Ballad of Songbirds & Snakes
    'tt14230458', // Poor Things
    'tt11858890', // The Beekeeper
    'tt0816692',  // Interstellar
    'tt1375666',  // Inception
  ],
  popular: [
    'tt0111161',  // The Shawshank Redemption
    'tt0068646',  // The Godfather
    'tt0468569',  // The Dark Knight
    'tt0071562',  // The Godfather Part II
    'tt0050083',  // 12 Angry Men
    'tt0108052',  // Schindler's List
    'tt0167260',  // The Lord of the Rings: The Return of the King
    'tt0110912',  // Pulp Fiction
    'tt0120737',  // The Lord of the Rings: The Fellowship of the Ring
    'tt0060196',  // The Good, the Bad and the Ugly
  ],
  top_rated: [
    'tt0111161',  // The Shawshank Redemption
    'tt0068646',  // The Godfather
    'tt0468569',  // The Dark Knight
    'tt0167260',  // The Lord of the Rings: The Return of the King
    'tt0137523',  // Fight Club
    'tt0109830',  // Forrest Gump
    'tt0816692',  // Interstellar
    'tt0133093',  // The Matrix
    'tt0099685',  // Goodfellas
    'tt1375666',  // Inception
  ],
  upcoming: [
    'tt6791350',  // Guardians of the Galaxy Vol. 3
    'tt10366206', // John Wick: Chapter 4
    'tt15398776', // Oppenheimer
    'tt9362722',  // Spider-Man: Across the Spider-Verse
    'tt14230458', // Poor Things
    'tt1745960',  // Top Gun: Maverick
    'tt10298810', // The Hunger Games
    'tt11858890', // The Beekeeper
    'tt5537002',  // Killers of the Flower Moon
    'tt9764362',  // Barbie
  ]
};

// Fetch movie details from OMDb
export const fetchMovieDetails = async (imdbId) => {
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?i=${imdbId}&apikey=${OMDB_API_KEY}&plot=full`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch movie details');
    }
    
    const data = await response.json();
    
    if (data.Response === 'False') {
      throw new Error(data.Error);
    }
    
    // Transform OMDb data to match our format
    return {
      id: data.imdbID,
      title: data.Title,
      original_title: data.Title,
      backdrop_path: data.Poster !== 'N/A' ? data.Poster : null,
      poster_path: data.Poster !== 'N/A' ? data.Poster : null,
      overview: data.Plot !== 'N/A' ? data.Plot : 'No overview available.',
      vote_average: data.imdbRating !== 'N/A' ? parseFloat(data.imdbRating) : 0,
      release_date: data.Released !== 'N/A' ? data.Released : 'Unknown',
      runtime: data.Runtime !== 'N/A' ? parseInt(data.Runtime) : 0,
      genres: data.Genre !== 'N/A' ? data.Genre.split(', ').map((g, i) => ({ id: i, name: g })) : [],
      tagline: data.Awards !== 'N/A' ? data.Awards : '',
      year: data.Year,
      rated: data.Rated,
      actors: data.Actors !== 'N/A' ? data.Actors.split(', ') : [],
      director: data.Director !== 'N/A' ? data.Director : 'Unknown',
      writer: data.Writer !== 'N/A' ? data.Writer : 'Unknown',
    };
  } catch (error) {
    console.error('Error fetching movie from OMDb:', error);
    throw error;
  }
};

// Fetch multiple movies by category
export const fetchMoviesByCategory = async (category = 'now_playing') => {
  const imdbIds = movieCategories[category] || movieCategories.now_playing;
  
  try {
    const moviePromises = imdbIds.map(id => fetchMovieDetails(id));
    const movies = await Promise.all(moviePromises);
    return movies.filter(movie => movie !== null);
  } catch (error) {
    console.error('Error fetching movies by category:', error);
    return [];
  }
};

// Search movies by title
export const searchMovies = async (searchTerm) => {
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&apikey=${OMDB_API_KEY}&type=movie`
    );
    
    const data = await response.json();
    
    if (data.Response === 'False') {
      return [];
    }
    
    // Transform search results
    return data.Search.map(movie => ({
      id: movie.imdbID,
      title: movie.Title,
      original_title: movie.Title,
      backdrop_path: movie.Poster !== 'N/A' ? movie.Poster : null,
      poster_path: movie.Poster !== 'N/A' ? movie.Poster : null,
      release_date: movie.Year,
      year: movie.Year,
    }));
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};

// Get YouTube trailer
export const getTrailerKey = (imdbId) => {
  const trailerMap = {
    'tt0111161': '6hB3S9bIaco', // Shawshank Redemption
    'tt0068646': 'sY1S34973zA', // The Godfather
    'tt0468569': 'EXeTwQWrcwY', // The Dark Knight
    'tt15398776': 'uYPbbksJxIg', // Oppenheimer
    'tt1375666': 'YoHD9XEInc0', // Inception
    'tt0816692': 'zSWdZVtXT7E', // Interstellar
    'tt0109830': 'bLvqoHBptjg', // Forrest Gump
    'tt0133093': 'vKQi3bBA1y8', // The Matrix
    'tt10366206': 'qEVUtrk8_B4', // John Wick 4
    'tt9362722': 'shW9i6k8cB0', // Spider-Man ATSV
    'tt1745960': 'giXco2jaZ_4', // Top Gun Maverick
    'tt6791350': 'u3V5KDHRQvk', // Guardians 3
  };
  
  return trailerMap[imdbId] || 'dQw4w9WgXcQ';
};