import api from './api'

export const movieService = {
  searchMovies: (query, page = 1) => 
    api.get('/api/movies/search', { params: { query, page } }),
    
  getMovieDetails: (id) => 
    api.get(`/api/movies/detail/${id}`),
    
  getMoviesByCategory: (category) => 
    api.get(`/api/movies/${category}`),
}
