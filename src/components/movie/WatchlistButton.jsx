import { useState } from 'react'
import { Plus, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import useWatchlistStore from '../../store/watchlistStore'
import { watchlistService } from '../../services/watchlistService'

function WatchlistButton({ movieId, className = '' }) {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthStore()
  const { watchlistIds, toggleId } = useWatchlistStore()
  const [isLoading, setIsLoading] = useState(false)

  // Check if current movie is in the watchlist array
  const isInWatchlist = watchlistIds.includes(movieId)

  const handleToggle = async (e) => {
    e.stopPropagation() // Prevent triggering parent clicks (like opening modal)

    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    if (isLoading) return // Prevent spamming

    setIsLoading(true)
    
    // Optimistic UI Update - Toggle instantly for better UX
    toggleId(movieId)

    try {
      await watchlistService.toggleWatchlist(movieId)
      // Success, no need to revert
    } catch (error) {
      console.error('Failed to toggle watchlist:', error)
      // Revert the optimistic update on failure
      toggleId(movieId)
      // TODO: Here we could trigger a global error Toast/Alert if we had a Toast Context
      alert('Gagal memperbarui watchlist. Silakan coba lagi.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleToggle}
      disabled={isLoading}
      className={`flex items-center justify-center rounded-full border border-gray-400 bg-black/50 hover:border-white hover:bg-white/20 transition-all z-20 ${className}`}
      title={isInWatchlist ? "Hapus dari Daftar Saya" : "Tambahkan ke Daftar Saya"}
      aria-label={isInWatchlist ? "Hapus dari Daftar Saya" : "Tambahkan ke Daftar Saya"}
    >
      {isInWatchlist ? (
        <Check size={20} className="text-white" />
      ) : (
        <Plus size={20} className="text-white" />
      )}
    </button>
  )
}

export default WatchlistButton
