import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Trash2 } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { useWishlistStore } from '../store/index.js'
import toast from 'react-hot-toast'

export default function Wishlist() {
  const { items, removeItem } = useWishlistStore()

  return (
    <>
      <SEOHead title="My Wishlist" noIndex />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <div className="flex items-center gap-3 mb-8">
            <Heart className="w-6 h-6 text-red-400 fill-red-400" />
            <h1 className="text-3xl font-black text-white font-['Outfit']">My Wishlist</h1>
            <span className="tag">{items.length} items</span>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">💔</div>
              <h2 className="text-2xl font-black text-white mb-3">Your wishlist is empty</h2>
              <p className="text-white/60 mb-8">Save your favourite destinations, hotels and packages here</p>
              <Link to="/destinations" className="btn-primary px-8 py-3 rounded-xl inline-block">Explore Destinations</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map(item => (
                <motion.div key={item.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="glass-card overflow-hidden">
                  <div className="relative aspect-video rounded-t-2xl overflow-hidden">
                    <img src={item.image} alt={item.city} className="w-full h-full object-cover" />
                    <button onClick={() => { removeItem(item.id); toast.success('Removed from wishlist') }}
                      className="absolute top-3 right-3 w-8 h-8 glass rounded-lg flex items-center justify-center text-red-400 hover:bg-red-500/20 transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-white">{item.city}, {item.country}</h3>
                    <p className="text-sm text-indigo-300 mt-1">from {item.price}</p>
                    <Link to={`/destinations/${item.city?.toLowerCase()}`} className="btn-primary w-full mt-3 text-sm py-2 text-center block rounded-xl">
                      Explore
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
