import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import useScrollNavbar from '../../hooks/useScrollNavbar'
import useAuthStore from '../../store/authStore'

function Navbar() {
  const isScrolled = useScrollNavbar()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  const handleLogout = async () => {
    try {
      const { default: api } = await import('../../services/api')
      await api.post('/api/logout')
    } catch {
      // ignore
    }
    logout()
    setMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#141414] shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-[#E50914] text-2xl font-bold tracking-wide">
            MOOvie
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              to="/search"
              className={`text-sm font-medium transition-colors ${
                isActive('/search') ? 'text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              Search
            </Link>
            {isAuthenticated && (
              <Link
                to="/my-list"
                className={`text-sm font-medium transition-colors ${
                  isActive('/my-list') ? 'text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                My List
              </Link>
            )}

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400">{user?.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-[#E50914] hover:bg-[#f6121d] text-white text-sm font-medium px-4 py-1.5 rounded transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#141414] border-t border-gray-800 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block text-sm text-gray-300 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/search"
              className="block text-sm text-gray-300 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              Search
            </Link>
            {isAuthenticated && (
              <Link
                to="/my-list"
                className="block text-sm text-gray-300 hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                My List
              </Link>
            )}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="block text-sm text-gray-300 hover:text-white"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="block text-sm text-[#E50914] font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
