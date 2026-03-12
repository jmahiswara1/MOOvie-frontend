const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500' // Using w500 to save bandwidth for lists

function MovieCard({ movie, onClick }) {
  if (!movie || !movie.poster_path) return null

  return (
    <div
      onClick={() => onClick && onClick(movie)}
      className="relative flex-none cursor-pointer w-[120px] sm:w-[150px] md:w-[200px] lg:w-[240px] transition-transform duration-300 hover:scale-105 hover:z-10 group"
    >
      <img
        src={`${IMAGE_BASE_URL}${movie.poster_path}`}
        alt={movie.title || movie.name}
        className="w-full h-full object-cover rounded shadow-md"
        loading="lazy"
      />
      {/* Optional: subtle overlay on hover to match Netflix style */}
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded" />
    </div>
  )
}

export default MovieCard
