import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import MovieCard from './MovieCard'

function MovieRow({ title, movies, onMovieClick }) {
  const rowRef = useRef(null)
  const [isScrolled, setIsScrolled] = useState(false)

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' })
      setIsScrolled(direction === 'right' || scrollTo > 0)
    }
  }

  // Update scrolled state manually if user swipes
  const handleScrollEvent = () => {
    if (rowRef.current) {
      setIsScrolled(rowRef.current.scrollLeft > 0)
    }
  }

  if (!movies || movies.length === 0) return null

  return (
    <div className="py-4 md:py-6 relative group">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4 px-4 sm:px-6 lg:px-8">
        {title}
      </h2>

      <div className="relative">
        {/* Left Arrow Button */}
        <button
          className={`absolute left-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/80 text-white w-12 hidden md:flex items-center justify-center transition-opacity duration-300 ${
            isScrolled ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
          }`}
          onClick={() => handleScroll('left')}
        >
          <ChevronLeft size={40} />
        </button>

        {/* Movie Cards Container */}
        <div
          ref={rowRef}
          onScroll={handleScrollEvent}
          className="flex gap-2 md:gap-4 overflow-x-auto hide-scrollbar px-4 sm:px-6 lg:px-8 pb-4 pt-2 -mt-2"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
          ))}
        </div>

        {/* Right Arrow Button */}
        <button
          className="absolute right-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/80 text-white w-12 hidden md:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          onClick={() => handleScroll('right')}
        >
          <ChevronRight size={40} />
        </button>
      </div>
    </div>
  )
}

export default MovieRow
