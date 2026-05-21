import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plane, Hotel, MapPin, Bus, Train, Car, Globe, Umbrella,
  Tag, BookOpen, Menu, X, User, Heart, Bell, ChevronDown,
  Search, Moon, Sun, LogOut, Settings, LayoutDashboard, Star
} from 'lucide-react'
import { useAuthStore, useUIStore } from '../store/index.js'
import { auth } from '../firebase/config.js'
import { signOut } from 'firebase/auth'
import toast from 'react-hot-toast'

const navLinks = [
  { label: 'Flights', icon: Plane, path: '/flights', color: 'text-indigo-400' },
  { label: 'Hotels', icon: Hotel, path: '/hotels', color: 'text-amber-400' },
  { label: 'Trains', icon: Train, path: '/trains', color: 'text-cyan-400' },
  { label: 'Buses', icon: Bus, path: '/buses', color: 'text-green-400' },
  { label: 'Holidays', icon: Umbrella, path: '/holidays', color: 'text-pink-400' },
  { label: 'Cabs', icon: Car, path: '/cabs', color: 'text-yellow-400' },
  { label: 'Destinations', icon: Globe, path: '/destinations', color: 'text-purple-400' },
  { label: 'Offers', icon: Tag, path: '/offers', color: 'text-red-400' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const { user } = useAuthStore()
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu, isDarkMode, toggleDarkMode } = useUIStore()
  const navigate = useNavigate()
  const location = useLocation()
  const moreRef = useRef(null)
  const userRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    closeMobileMenu()
  }, [location.pathname])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false)
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      useAuthStore.getState().logout()
      toast.success('Logged out successfully')
      navigate('/')
    } catch (err) {
      toast.error('Failed to logout')
    }
  }

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/')

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a0a1a]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30"
              >
                <Plane className="w-5 h-5 text-white" fill="white" />
              </motion.div>
              <div>
                <span className="text-xl font-black font-['Outfit'] gradient-text">SkyRoute</span>
                <div className="text-[9px] text-white/40 tracking-widest uppercase -mt-1">Travel Platform</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map(({ label, icon: Icon, path, color }) => (
                <Link
                  key={label}
                  to={path}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 group relative
                    ${isActive(path)
                      ? 'bg-indigo-500/15 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/8'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive(path) ? color : 'text-white/50 group-hover:' + color}`} />
                  {label}
                  {isActive(path) && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-xl bg-indigo-500/15 border border-indigo-500/20"
                    />
                  )}
                </Link>
              ))}


            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/70 hover:text-white transition-all hover:bg-white/8 sm:mr-1"
                aria-label="Toggle Theme"
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-500" />}
              </button>

              {user ? (
                <>
                  {/* Notifications */}
                  <button
                    onClick={() => setNotifOpen(!notifOpen)}
                    className="relative w-10 h-10 rounded-xl glass flex items-center justify-center text-white/70 hover:text-white transition-all hover:bg-white/8"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>

                  {/* Wishlist */}
                  <Link
                    to="/wishlist"
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/70 hover:text-white transition-all hover:bg-white/8"
                  >
                    <Heart className="w-5 h-5" />
                  </Link>

                  {/* User Menu */}
                  <div className="relative" ref={userRef}>
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-xl glass hover:bg-white/8 transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold">
                        {user.displayName?.[0] || user.email?.[0]?.toUpperCase() || 'U'}
                      </div>
                      <span className="text-sm font-medium text-white/90 hidden sm:block max-w-20 truncate">
                        {user.displayName?.split(' ')[0] || 'Account'}
                      </span>
                      <ChevronDown className="w-4 h-4 text-white/50" />
                    </button>
                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full right-0 mt-2 w-56 glass-dark rounded-2xl shadow-2xl overflow-hidden border border-white/10"
                        >
                          <div className="px-4 py-3 border-b border-white/10">
                            <p className="text-sm font-semibold text-white">{user.displayName || 'Traveller'}</p>
                            <p className="text-xs text-white/50 truncate">{user.email}</p>
                          </div>
                          {[
                            { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
                            { label: 'My Bookings', icon: Plane, path: '/dashboard/bookings' },
                            { label: 'Wishlist', icon: Heart, path: '/wishlist' },
                            { label: 'Settings', icon: Settings, path: '/dashboard/settings' },
                          ].map(({ label, icon: Icon, path }) => (
                            <Link
                              key={label}
                              to={path}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/8 transition-all"
                            >
                              <Icon className="w-4 h-4 text-indigo-400" />
                              {label}
                            </Link>
                          ))}
                          <div className="border-t border-white/10">
                            <button
                              onClick={handleLogout}
                              className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all w-full"
                            >
                              <LogOut className="w-4 h-4" />
                              Logout
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link to="/login" className="btn-ghost text-sm py-2 px-4">
                    Login
                  </Link>
                  <Link to="/register">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary text-sm py-2 px-5"
                    >
                      Sign Up
                    </motion.button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-white transition-all"
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <X className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <Menu className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden bg-[#0a0a1a]/98 backdrop-blur-xl border-t border-white/10"
            >
              <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
                {navLinks.map(({ label, icon: Icon, path, color }) => (
                  <Link
                    key={label}
                    to={path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(path) ? 'bg-indigo-500/15 text-white' : 'text-white/70 hover:text-white hover:bg-white/8'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${color}`} />
                    {label}
                  </Link>
                ))}
                <div className="border-t border-white/10 pt-3 mt-3 flex gap-2">
                  {user ? (
                    <Link to="/dashboard" className="btn-primary text-sm py-2.5 flex-1 text-center rounded-xl">
                      Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link to="/login" className="btn-ghost text-sm py-2.5 flex-1 text-center rounded-xl">Login</Link>
                      <Link to="/register" className="btn-primary text-sm py-2.5 flex-1 text-center rounded-xl">Sign Up</Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
