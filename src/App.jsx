import { Outlet } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import LoadingBar from './components/common/LoadingBar'
import useSessionCheck from './hooks/useSessionCheck'

function App() {
  const isCheckingSession = useSessionCheck()

  if (isCheckingSession) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        {/* Simple Netflix red loader rings */}
        <div className="w-12 h-12 border-4 border-[#141414] border-t-[#E50914] rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#141414] text-white flex flex-col">
      <LoadingBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App
