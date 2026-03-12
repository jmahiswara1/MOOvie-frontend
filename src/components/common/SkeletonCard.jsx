function SkeletonCard() {
  return (
    <div className="relative flex-none w-[120px] sm:w-[150px] md:w-[200px] lg:w-[240px] aspect-[2/3] bg-gray-800 rounded animate-pulse">
      {/* Placeholder image area */}
      <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-700 rounded" />
    </div>
  )
}

export default SkeletonCard
