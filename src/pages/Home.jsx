import { useState, useEffect } from 'react'
import HeroBanner from '../components/movie/HeroBanner'
import MovieRow from '../components/movie/MovieRow'
import MovieModal from '../components/movie/MovieModal'
import Toast from '../components/common/Toast'
import { movieService } from '../services/movieService'
import SkeletonCard from '../components/common/SkeletonCard'

function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [toastMessage, setToastMessage] = useState(null)

  const [trending, setTrending] = useState([])
  const [action, setAction] = useState([])
  const [comedy, setComedy] = useState([])
  const [horror, setHorror] = useState([])
  const [topRated, setTopRated] = useState([])
  
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setIsLoading(true)
        // Fetch categories in parallel
        const [
          trendingRes,
          actionRes,
          comedyRes,
          horrorRes,
          topRatedRes
        ] = await Promise.all([
          movieService.getMoviesByCategory('trending'),
          movieService.getMoviesByCategory('action'),
          movieService.getMoviesByCategory('comedy'),
          movieService.getMoviesByCategory('horror'),
          movieService.getMoviesByCategory('top_rated')
        ])

        setTrending(trendingRes.data.data)
        setAction(actionRes.data.data)
        setComedy(comedyRes.data.data)
        setHorror(horrorRes.data.data)
        setTopRated(topRatedRes.data.data)

      } catch (err) {
        console.error('Failed to fetch home page data:', err)
        setError('Gagal memuat film. Silakan coba lagi nanti.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchHomeData()
  }, [])

  const handleMovieClick = async (movie) => {
    try {
      // Opt: We could pass the partial movie object to the modal immediately to show it faster
      // and update with the deeper fetched details
      setSelectedMovie(movie)
      
      const res = await movieService.getMovieDetails(movie.id)
      setSelectedMovie(res.data.data)
    } catch (error) {
       console.error("Failed fetching movie details", error)
    }
  }

  const heroMovie = trending.length > 0 ? trending[Math.floor(Math.random() * trending.length)] : null

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-red-500">{error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      {!isLoading && heroMovie ? (
         <HeroBanner 
           movie={heroMovie} 
           onMoreInfo={handleMovieClick} 
         />
      ) : (
         <div className="h-[80vh] w-full bg-[#141414] animate-pulse"></div>
      )}

      <div className="relative z-20 -mt-24 md:-mt-32 pb-12">
        {isLoading ? (
          <div className="px-4 sm:px-6 lg:px-8 space-y-8 mt-12">
             {/* Skeleton Rows */}
             {[1,2,3].map(row => (
               <div key={row} className="space-y-4">
                  <div className="w-48 h-6 bg-gray-800 rounded animate-pulse"></div>
                  <div className="flex gap-4 overflow-hidden">
                    {[1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)}
                  </div>
               </div>
             ))}
          </div>
        ) : (
          <>
            <MovieRow title="Sedang Tren" movies={trending} onMovieClick={handleMovieClick} />
            <MovieRow title="Pilihan Terbaik" movies={topRated} onMovieClick={handleMovieClick} />
            <MovieRow title="Aksi Menegangkan" movies={action} onMovieClick={handleMovieClick} />
            <MovieRow title="Komedi Kocak" movies={comedy} onMovieClick={handleMovieClick} />
            <MovieRow title="Horror Menyeramkan" movies={horror} onMovieClick={handleMovieClick} />
          </>
        )}
      </div>

      <MovieModal 
        isOpen={!!selectedMovie} 
        movie={selectedMovie} 
        onClose={() => setSelectedMovie(null)} 
      />

      {toastMessage && (
        <Toast 
          message={toastMessage} 
          type="info" 
          onClose={() => setToastMessage(null)} 
        />
      )}
    </div>
  )
}

export default Home
