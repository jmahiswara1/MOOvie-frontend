import { useState, useEffect } from 'react'
import { watchlistService } from '../services/watchlistService'
import { movieService } from '../services/movieService'
import MovieCard from '../components/movie/MovieCard'
import MovieModal from '../components/movie/MovieModal'
import SkeletonCard from '../components/common/SkeletonCard'

function MyList() {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // Basic pagination state if needed in future, currently 
  // fetching first page for simplicity
  const [page, setPage] = useState(1) 
  const [totalPages, setTotalPages] = useState(1)

  const [selectedMovie, setSelectedMovie] = useState(null)

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        setIsLoading(true)
        const response = await watchlistService.getWatchlist(page)
        setMovies(response.data.data)
        
        if (response.data.meta) {
          setTotalPages(response.data.meta.last_page)
        }
      } catch (err) {
        console.error('Failed to fetch watchlist:', err)
        setError('Gagal memuat daftar tontonan.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchWatchlist()
  }, [page]) // Refetch when page changes

  const handleMovieClick = async (movie) => {
    try {
      setSelectedMovie(movie)
      const res = await movieService.getMovieDetails(movie.id)
      setSelectedMovie(res.data.data)
    } catch (err) {
      console.error('Failed fetching details', err)
    }
  }

  // Remove movie from local state when closed to ensure UI updates seamlessly if it was removed in the modal
  const handleModalClose = () => {
    setSelectedMovie(null)
    // Optional: reload watchlist here, but we'll keep it simple for now
  }

  return (
    <div className="pt-24 min-h-screen px-4 sm:px-6 lg:px-8 bg-[#141414]">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Daftar Saya</h1>

        {error && <p className="text-red-500">{error}</p>}

        {!error && (
          <>
            {isLoading ? (
               <div className="flex flex-wrap gap-4">
                 {[...Array(10)].map((_, i) => <SkeletonCard key={i} />)}
               </div>
            ) : (
              <>
                {movies.length === 0 ? (
                  <div className="text-gray-400 text-center py-20">
                    <p className="text-xl mb-4">Belum ada film di Daftar Anda.</p>
                    <p>Jelajahi film dan klik tanda tambah (+) untuk menyimpannya.</p>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-4 pb-20">
                    {movies.map(movie => (
                       <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
                    ))}
                  </div>
                )}
                
                {/* Simple Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex justify-center gap-4 py-8">
                     <button 
                       disabled={page === 1}
                       onClick={() => setPage(p => p - 1)}
                       className="px-4 py-2 bg-gray-800 disabled:opacity-50 border border-gray-600 rounded"
                     >
                       Sebelumnya
                     </button>
                     <span className="flex items-center">Halaman {page} dari {totalPages}</span>
                     <button 
                       disabled={page === totalPages}
                       onClick={() => setPage(p => p + 1)}
                       className="px-4 py-2 bg-gray-800 disabled:opacity-50 border border-gray-600 rounded"
                     >
                       Selanjutnya
                     </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>

      <MovieModal 
        isOpen={!!selectedMovie} 
        movie={selectedMovie} 
        onClose={handleModalClose} 
      />
    </div>
  )
}

export default MyList
