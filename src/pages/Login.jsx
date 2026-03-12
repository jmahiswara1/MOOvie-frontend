import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import useAuthStore from '../store/authStore'
import useWatchlistStore from '../store/watchlistStore'
import { watchlistService } from '../services/watchlistService'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  
  const navigate = useNavigate()
  const { setUser } = useAuthStore()
  const { setWatchlistIds } = useWatchlistStore()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // 1. Get CSRF Cookie from Sanctum
      await authService.getCsrfCookie()

      // 2. Post Login Credentials
      const response = await authService.login({ email, password })
      
      // 3. Update Auth Store
      if (response.data && response.data.data) {
        setUser(response.data.data)

        // 4. Fetch Watchlist IDs for optimistic UI on WatchlistButton
        try {
          const watchlistRes = await watchlistService.getWatchlistIds()
          if (watchlistRes.data && watchlistRes.data.data) {
            setWatchlistIds(watchlistRes.data.data)
          }
        } catch (wlErr) {
          console.error('Failed fetching watchlist IDs after login', wlErr)
        }

        // 5. Navigate to Home
        navigate('/', { replace: true })
      }
    } catch (err) {
      console.error('Login error:', err)
      if (err.response?.status === 422 || err.response?.status === 401) {
        setError('Email atau password salah.')
      } else {
        setError('Terjadi kesalahan pada server. Coba lagi nanti.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141414] px-4 pt-16">
      {/* Background Image (Netflix style) */}
      <div className="absolute inset-0 z-0 hidden md:block opacity-50">
        <img 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/93da5c27-be66-427c-8b72-5cb39d275279/94eb5ad7-10d8-4cca-bf45-ac52e0a052c0/ID-en-20240226-popsignuptwoweeks-perspective_alpha_website_large.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Login Box */}
      <div className="relative z-10 w-full max-w-md bg-black/80 md:p-16 p-8 rounded-md">
        <h1 className="text-3xl font-bold text-white mb-8">Masuk</h1>
        
        {error && (
          <div className="bg-[#e87c03] text-white p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email atau nomor telepon"
              className="w-full bg-[#333] text-white rounded p-4 focus:outline-none focus:bg-[#454545] transition-colors"
              required
            />
          </div>
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sandi"
              className="w-full bg-[#333] text-white rounded p-4 focus:outline-none focus:bg-[#454545] transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#E50914] text-white font-bold rounded py-3 mt-4 hover:bg-[#f40612] transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Memuat...' : 'Masuk'}
          </button>
        </form>

        <div className="mt-16 text-gray-400">
          Baru di MOOvie?{' '}
          <Link text-white to="/register" className="text-white hover:underline">
            Daftar sekarang.
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login
