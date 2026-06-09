import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="page-container">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}