import { Play, Info } from 'lucide-react'
import WatchlistButton from './WatchlistButton'

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original'

function HeroBanner({ movie, onMoreInfo }) {
  if (!movie) return <div className="h-[80vh] bg-[#141414] animate-pulse"></div>

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str
  }

  return (
    <div className="relative h-[80vh] w-full text-white">
      {/* Background Image */}
      <div className="absolute w-full h-full">
        <img
          src={`${IMAGE_BASE_URL}${movie?.backdrop_path}`}
          alt={movie?.title || movie?.name}
          className="w-full h-full object-cover"
        />
        {/* Vignette gradients */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/20 to-[#141414]"></div>
      </div>

      {/* Content */}
      <div className="absolute bottom-[20%] left-4 md:left-12 lg:left-navbar max-w-2xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        
        <p className="text-gray-200 text-sm md:text-base lg:text-lg mb-6 leading-relaxed drop-shadow-md">
          {truncate(movie?.overview, 150)}
        </p>

        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={() => onMoreInfo && onMoreInfo(movie)}
            className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded font-semibold hover:bg-gray-300 transition-colors"
          >
            <Play fill="black" size={24} />
            <span className="hidden sm:inline">Trailer</span>
          </button>
          <button
            onClick={() => onMoreInfo && onMoreInfo(movie)}
            className="flex items-center gap-2 bg-gray-500/70 text-white px-6 md:px-8 py-2 md:py-3 rounded font-semibold hover:bg-gray-500/50 transition-colors"
          >
            <Info size={24} />
            <span className="hidden sm:inline">Selengkapnya</span>
          </button>
          <WatchlistButton movieId={movie.id} className="w-10 h-10 md:w-12 md:h-12" />
        </div>
      </div>
    </div>
  )
}

export default HeroBanner
