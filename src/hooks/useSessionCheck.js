import { useEffect, useState } from 'react'
import { authService } from '../services/authService'
import { watchlistService } from '../services/watchlistService'
import useAuthStore from '../store/authStore'
import useWatchlistStore from '../store/watchlistStore'

function useSessionCheck() {
  const [isChecking, setIsChecking] = useState(true)
  const { setUser } = useAuthStore()
  const { setWatchlistIds } = useWatchlistStore()

  useEffect(() => {
    const checkSession = async () => {
      try {
        // First check profile to see if user is authenticated
        const response = await authService.getProfile()
        
        if (response.data && response.data.data) {
          // User is authenticated, update store
          setUser(response.data.data)
          
          // Then fetch watchlist IDs for this user
          try {
            const watchlistRes = await watchlistService.getWatchlistIds()
            if (watchlistRes.data && watchlistRes.data.data) {
              setWatchlistIds(watchlistRes.data.data)
            }
          } catch (watchlistError) {
            console.error('Failed to sync watchlist IDs on load:', watchlistError)
          }
        }
      } catch (error) {
        // 401 Unauthorized is expected if user is not logged in / no valid cookie
        // The api.js interceptor will handle clearing the store, so we just log silently here if not 401
        if (error.response?.status !== 401) {
          console.error('Session check failed:', error)
        }
      } finally {
        setIsChecking(false)
      }
    }

    checkSession()
  }, [setUser, setWatchlistIds])

  return isChecking
}

export default useSessionCheck
