import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

function PageSkeleton() {
  return (
    <div className="min-h-screen hero-gradient flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="text-2xl">✈️</span>
        </div>
        <div className="skeleton h-4 w-32 mx-auto rounded" />
      </div>
    </div>
  )
}

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      <Navbar />
      <main>
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
