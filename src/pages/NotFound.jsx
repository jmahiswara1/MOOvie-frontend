import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="min-h-screen pt-16 flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-bold text-[#E50914] mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-white mb-4">Halaman Tidak Ditemukan</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        Maaf, halaman yang Anda cari tidak ada. Mungkin sudah dipindahkan atau dihapus.
      </p>
      <Link
        to="/"
        className="bg-[#E50914] hover:bg-[#f6121d] text-white font-medium px-6 py-3 rounded transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}

export default NotFound
