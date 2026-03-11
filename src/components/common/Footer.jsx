import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-[#E50914] text-xl font-bold mb-3">MOOvie</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Jelajahi dunia film. Temukan film favoritmu, simpan ke watchlist,
              dan nikmati pengalaman sinematik terbaik.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium mb-3">Menu</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/search" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Search
                </Link>
              </li>
              <li>
                <Link to="/my-list" className="text-gray-400 text-sm hover:text-white transition-colors">
                  My List
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-medium mb-3">Akun</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/login" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Register
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} MOOvie. Dibuat untuk tugas Pemrograman Web.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
