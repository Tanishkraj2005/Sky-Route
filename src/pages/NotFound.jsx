import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Plane } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'

export default function NotFound() {
  return (
    <>
      <SEOHead title="404 - Page Not Found" noIndex />
      <div className="min-h-screen hero-gradient flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-lg"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="text-8xl mb-6"
          >
            ✈️
          </motion.div>
          <h1 className="text-8xl font-black gradient-text font-['Outfit'] mb-4">404</h1>
          <h2 className="text-2xl font-bold text-white mb-3">Oops! This page took off without you</h2>
          <p className="text-white/60 mb-8">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary flex items-center gap-2 px-8 py-3 rounded-xl">
                <Home className="w-5 h-5" /> Go Home
              </motion.button>
            </Link>
            <Link to="/flights">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-ghost flex items-center gap-2 px-8 py-3 rounded-xl">
                <Plane className="w-5 h-5" /> Search Flights
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  )
}
