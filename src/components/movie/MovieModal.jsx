import { useEffect } from 'react'
import { X, Star, Plus, Check } from 'lucide-react'
import ReactPlayer from 'react-player'
import WatchlistButton from './WatchlistButton'

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w1280'

function MovieModal({ movie, isOpen, onClose }) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => { document.body.style.overflow = 'auto' }
  }, [isOpen])

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  if (!isOpen || !movie) return null

  // Find a YouTube trailer if available
  const trailer = movie.videos?.results?.find(
    (vid) => vid.site === 'YouTube' && vid.type === 'Trailer'
  )

  const releaseYear = movie.release_date ? movie.release_date.split('-')[0] : 
                      (movie.first_air_date ? movie.first_air_date.split('-')[0] : 'N/A')

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-[#181818] text-white w-full max-w-4xl max-h-[90vh] rounded-lg shadow-2xl overflow-y-auto hide-scrollbar z-10 animate-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 bg-[#181818] hover:bg-white hover:text-black rounded-full p-2 transition-colors border border-gray-600"
        >
          <X size={24} />
        </button>

        {/* Media Header (16:9 Aspect Ratio) */}
        <div className="relative w-full pb-[56.25%] bg-black rounded-t-lg overflow-hidden">
          {trailer ? (
            <div className="absolute top-0 left-0 w-full h-full">
              <ReactPlayer
                url={`https://www.youtube.com/watch?v=${trailer.key}`}
                width="100%"
                height="100%"
                playing={true}
                muted={true}
                controls={false}
                loop={true}
                config={{
                  youtube: {
                    playerVars: { modestbranding: 1, showinfo: 0, rel: 0 }
                  }
                }}
              />
              {/* Fallback gradient at the bottom so text below isn't obscured if video is too bright */}
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#181818] to-transparent pointer-events-none"></div>
            </div>
          ) : (
            <div className="absolute top-0 left-0 w-full h-full">
              <img
                src={`${IMAGE_BASE_URL}${movie.backdrop_path}`}
                alt={movie.title || movie.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#181818] to-transparent"></div>
            </div>
          )}
          
          {/* Title overlay on media */}
          <div className="absolute bottom-6 left-8 right-8 flex items-end justify-between">
             <h2 className="text-3xl md:text-5xl font-bold drop-shadow-lg max-w-[80%]">
                {movie.title || movie.name}
             </h2>
             <WatchlistButton movieId={movie.id} className="w-10 h-10 md:w-12 md:h-12 mb-2" />
          </div>
        </div>

        {/* Details Body */}
        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Main Info */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-4 text-sm font-semibold">
                <span className="text-green-500">
                   {(movie.vote_average * 10).toFixed(0)}% Match
                </span>
                <span className="text-gray-400">{releaseYear}</span>
                {/* Format Runtime if available from detail API */}
                {movie.runtime && (
                  <span className="text-gray-400 border border-gray-600 px-1 rounded">
                    {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                  </span>
                )}
              </div>

              <p className="text-gray-200 text-lg leading-relaxed">
                {movie.overview}
              </p>
            </div>

            {/* Sidebar Meta Info */}
            <div className="w-full md:w-1/3 space-y-4 text-sm">
              {/* Cast */}
              {movie.credits?.cast && (
                <div>
                  <span className="text-gray-500 mr-2">Pemeran:</span>
                  <span className="text-gray-300">
                    {movie.credits.cast.slice(0, 5).map(c => c.name).join(', ')}
                  </span>
                </div>
              )}
              
              {/* Genres */}
              {movie.genres && (
                <div>
                  <span className="text-gray-500 mr-2">Genre:</span>
                  <span className="text-gray-300">
                    {movie.genres.map(g => g.name).join(', ')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieModal
