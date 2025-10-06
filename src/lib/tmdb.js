// The Movie Database (TMDb) API configuration
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = 'your-tmdb-api-key'; // TODO: Replace with actual API key
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Generic API request function
const tmdbRequest = async (endpoint, params = {}) => {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', TMDB_API_KEY);
  url.searchParams.append('language', 'pt-BR');
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value.toString());
    }
  });

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`TMDb API error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('TMDb API request failed:', error);
    throw error;
  }
};

// Get popular movies
export const getPopularMovies = async (page = 1) => {
  return await tmdbRequest('/movie/popular', { page });
};

// Search movies by query
export const searchMovies = async (query, page = 1) => {
  return await tmdbRequest('/search/movie', { query, page });
};

// Get movie details by ID
export const getMovieDetails = async (movieId) => {
  return await tmdbRequest(`/movie/${movieId}`);
};

// Get movies by genre
export const getMoviesByGenre = async (genreId, page = 1) => {
  return await tmdbRequest('/discover/movie', { 
    with_genres: genreId, 
    page,
    sort_by: 'popularity.desc'
  });
};

// Get movie genres
export const getGenres = async () => {
  return await tmdbRequest('/genre/movie/list');
};

// Get top rated movies
export const getTopRatedMovies = async (page = 1) => {
  return await tmdbRequest('/movie/top_rated', { page });
};

// Get now playing movies
export const getNowPlayingMovies = async (page = 1) => {
  return await tmdbRequest('/movie/now_playing', { page });
};

// Get upcoming movies
export const getUpcomingMovies = async (page = 1) => {
  return await tmdbRequest('/movie/upcoming', { page });
};

// Helper function to get full image URL
export const getImageUrl = (imagePath, size = 'w500') => {
  if (!imagePath) return null;
  return `https://image.tmdb.org/t/p/${size}${imagePath}`;
};

// Helper function to format movie data
export const formatMovieData = (movie) => {
  return {
    id: movie.id,
    title: movie.title,
    originalTitle: movie.original_title,
    overview: movie.overview,
    releaseDate: movie.release_date,
    posterPath: movie.poster_path,
    backdropPath: movie.backdrop_path,
    voteAverage: movie.vote_average,
    voteCount: movie.vote_count,
    popularity: movie.popularity,
    genreIds: movie.genre_ids,
    adult: movie.adult,
    originalLanguage: movie.original_language,
    posterUrl: getImageUrl(movie.poster_path),
    backdropUrl: getImageUrl(movie.backdrop_path, 'w1280')
  };
};

