import { useState, useEffect } from 'react'
import { Search as SearchIcon, X } from 'lucide-react'
import { movieService } from '../services/movieService'
import useDebounce from '../hooks/useDebounce'
import MovieCard from '../components/movie/MovieCard'
import MovieModal from '../components/movie/MovieModal'
import SkeletonCard from '../components/common/SkeletonCard'

function Search() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)
  
  const [results, setResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const [selectedMovie, setSelectedMovie] = useState(null)

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([])
      setIsLoading(false)
      setError(null)
      return
    }

    const fetchSearch = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await movieService.searchMovies(debouncedQuery)
        setResults(response.data.data)
      } catch (err) {
        console.error('Search error:', err)
        setError('Pencarian gagal. Coba lagi nanti.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchSearch()
  }, [debouncedQuery])

  const handleMovieClick = async (movie) => {
    try {
      setSelectedMovie(movie)
      const res = await movieService.getMovieDetails(movie.id)
      setSelectedMovie(res.data.data)
    } catch (err) {
      console.error('Failed fetching details', err)
    }
  }

  return (
    <div className="pt-24 min-h-screen px-4 sm:px-6 lg:px-8">
      {/* Search Bar */}
      <div className="max-w-3xl mx-auto mb-10 relative">
        <div className="relative flex items-center">
          <SearchIcon className="absolute left-4 text-gray-400" size={24} />
          <input
            type="text"
            className="w-full bg-[#333] text-white border border-gray-600 rounded-sm py-3 pl-12 pr-10 focus:outline-none focus:border-white text-lg placeholder-gray-400"
            placeholder="Judul, orang, genre"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button 
              className="absolute right-4 text-gray-400 hover:text-white"
              onClick={() => setQuery('')}
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {error && <p className="text-center text-red-500 mt-10">{error}</p>}

      {!error && (
        <>
          {isLoading ? (
            <div className="flex flex-wrap justify-center gap-4">
              {[...Array(10)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <div>
              {debouncedQuery && results.length === 0 ? (
                <div className="text-center text-gray-400 mt-20">
                  <p className="text-xl">Pencarian Anda untuk "{debouncedQuery}" tidak menemukan kecocokan.</p>
                  <p className="mt-2 text-sm">Saran:</p>
                  <ul className="mt-1 text-sm list-disc inline-block text-left">
                    <li>Coba kata kunci lain</li>
                    <li>Cek ejaan Anda</li>
                  </ul>
                </div>
              ) : (
                <div className="flex flex-wrap justify-center gap-4 pb-20">
                  {results.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      <MovieModal 
        isOpen={!!selectedMovie} 
        movie={selectedMovie} 
        onClose={() => setSelectedMovie(null)} 
      />
    </div>
  )
}

export default Search
