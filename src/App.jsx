import { Outlet } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import LoadingBar from './components/common/LoadingBar'

function App() {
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
