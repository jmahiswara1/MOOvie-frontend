import api from './api'

export const watchlistService = {
  getWatchlist: (page = 1) => 
    api.get('/api/watchlist', { params: { page } }),
    
  getWatchlistIds: () => 
    api.get('/api/watchlist/ids'),
    
  toggleWatchlist: (movieId) => 
    api.post('/api/watchlist/toggle', { movie_id: movieId }),
}
