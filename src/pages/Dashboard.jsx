import { useState } from 'react'
import { motion } from 'framer-motion'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Plane, Hotel, Heart, Settings, Bell,
  Star, TrendingUp, CreditCard, LogOut, User, ChevronRight
} from 'lucide-react'
import { useAuthStore, useBookingStore, useWishlistStore } from '../store/index.js'
import { auth } from '../firebase/config.js'
import { signOut } from 'firebase/auth'
import SEOHead from '../seo/SEOHead.jsx'
import toast from 'react-hot-toast'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
  { icon: Plane, label: 'My Bookings', path: '/dashboard/bookings' },
  { icon: Heart, label: 'Wishlist', path: '/dashboard/wishlist' },
  { icon: CreditCard, label: 'Payments', path: '/dashboard/payments' },
  { icon: Bell, label: 'Notifications', path: '/dashboard/notifications' },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
]

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="glass-card p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-2xl font-black text-white">{value}</p>
        <p className="text-sm text-white/60">{label}</p>
      </div>
    </div>
  )
}

function Overview({ user }) {
  const { bookings } = useBookingStore()
  const { items } = useWishlistStore()

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="glass-card p-6 bg-gradient-to-br from-indigo-900/40 to-purple-900/30">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-black text-white">
            {user?.displayName?.[0] || 'U'}
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Hello, {user?.displayName?.split(' ')[0] || 'Traveller'}! 👋</h2>
            <p className="text-white/60 text-sm">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-sm font-semibold text-amber-400">500 SkyCoins</span>
              <span className="text-xs text-white/40">• Gold Member</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Plane} label="Total Bookings" value={bookings.length || '0'} color="from-indigo-500 to-purple-600" />
        <StatCard icon={Heart} label="Wishlist Items" value={items.length || '0'} color="from-pink-500 to-red-500" />
        <StatCard icon={Star} label="SkyCoins" value="500" color="from-amber-400 to-orange-500" />
        <StatCard icon={TrendingUp} label="Total Saved" value="₹0" color="from-green-500 to-emerald-600" />
      </div>

      {/* Recent Bookings */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">Recent Bookings</h3>
        {bookings.length === 0 ? (
          <div className="text-center py-10">
            <div className="text-5xl mb-3">✈️</div>
            <p className="text-white/60 mb-4">No bookings yet. Start exploring!</p>
            <Link to="/flights" className="btn-primary text-sm px-6 py-2.5 inline-block rounded-xl">
              Book a Flight
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((b, i) => (
              <div key={i} className="flex items-center justify-between p-4 glass rounded-xl">
                <div className="flex items-center gap-3">
                  <Plane className="w-5 h-5 text-indigo-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">{b.from} → {b.to}</p>
                    <p className="text-xs text-white/50">{b.date}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-indigo-300">₹{b.price}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: '✈️', label: 'Book Flight', to: '/flights' },
            { icon: '🏨', label: 'Book Hotel', to: '/hotels' },
            { icon: '🌴', label: 'Holidays', to: '/holidays' },
            { icon: '🎁', label: 'Offers', to: '/offers' },
          ].map(({ icon, label, to }) => (
            <Link key={label} to={to} className="glass rounded-xl p-4 text-center hover:bg-indigo-500/15 transition-all group">
              <div className="text-2xl mb-2">{icon}</div>
              <p className="text-xs font-semibold text-white/70 group-hover:text-white transition-colors">{label}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { user, logout } = useAuthStore()
  const location = useLocation()

  const handleLogout = async () => {
    await signOut(auth)
    logout()
    toast.success('Logged out!')
  }

  const isActive = (path) => location.pathname === path

  return (
    <>
      <SEOHead title="My Dashboard" noIndex />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="glass-card p-4 sticky top-24">
                <div className="flex items-center gap-3 p-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white">
                    {user?.displayName?.[0] || 'U'}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white truncate">{user?.displayName || 'Traveller'}</p>
                    <p className="text-xs text-white/50 truncate">{user?.email}</p>
                  </div>
                </div>
                <nav className="space-y-1">
                  {navItems.map(({ icon: Icon, label, path }) => (
                    <Link key={path} to={path}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive(path) ? 'bg-indigo-500/20 text-white border border-indigo-500/30' : 'text-white/60 hover:text-white hover:bg-white/8'
                      }`}>
                      <Icon className={`w-4 h-4 ${isActive(path) ? 'text-indigo-400' : ''}`} />
                      {label}
                      {isActive(path) && <ChevronRight className="w-4 h-4 ml-auto text-indigo-400" />}
                    </Link>
                  ))}
                  <button onClick={handleLogout}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all w-full">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </nav>
              </div>
            </aside>

            {/* Content */}
            <main className="flex-1">
              <Routes>
                <Route index element={<Overview user={user} />} />
                <Route path="bookings" element={
                  <div className="glass-card p-6 text-center py-16">
                    <div className="text-5xl mb-3">✈️</div>
                    <p className="text-white text-lg font-bold mb-2">No Bookings Yet</p>
                    <p className="text-white/60 mb-6">Your booked flights, hotels, and packages will appear here.</p>
                    <Link to="/flights" className="btn-primary text-sm px-6 py-2.5 inline-block rounded-xl">Start Booking</Link>
                  </div>
                } />
                <Route path="wishlist" element={
                  <div className="glass-card p-6 text-center py-16">
                    <div className="text-5xl mb-3">❤️</div>
                    <p className="text-white text-lg font-bold mb-2">Your Wishlist</p>
                    <p className="text-white/60 mb-6">Save destinations, hotels and packages for later.</p>
                    <Link to="/destinations" className="btn-primary text-sm px-6 py-2.5 inline-block rounded-xl">Explore Destinations</Link>
                  </div>
                } />
                <Route path="*" element={<Overview user={user} />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
