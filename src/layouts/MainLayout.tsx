import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navigation/Navbar'
import Footer from '../components/Layout/Footer'
import FloatingContact from '../components/FloatingContact'

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export default Layout
