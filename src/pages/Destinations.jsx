import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Star, Heart, MapPin } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { trendingDestinations } from '../data/mockData.js'
import { useWishlistStore } from '../store/index.js'
import { staggerContainer, staggerItem } from '../animations/variants.js'
import toast from 'react-hot-toast'

export default function Destinations() {
  const { addItem, removeItem, isWishlisted } = useWishlistStore()

  const destinationsListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': 'Top Travel Destinations',
    'description': 'Handpicked top travel destinations from India',
    'url': 'https://skyroute.in/destinations',
    'itemListElement': trendingDestinations.map((dest, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'name': `${dest.city}, ${dest.country}`,
      'url': `https://skyroute.in/destinations/${dest.city.toLowerCase()}`,
    }))
  }

  return (
    <>
      <SEOHead
        title="Top Travel Destinations - Best Places to Visit in India & World"
        description="Discover the world's most beautiful travel destinations. Browse trending spots, beach destinations, hill stations & international hotspots. Plan your dream trip with SkyRoute."
        keywords="travel destinations, holiday destinations, best places to visit india, international destinations, world travel, tourist places, beach destinations, hill stations"
        canonicalUrl="https://skyroute.in/destinations"
        structuredData={destinationsListSchema}
        breadcrumbs={[{ name: 'Destinations', url: '/destinations' }]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="relative py-20 px-4 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80" alt="Destinations" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a]/70 to-[#0a0a1a]" />
          <div className="relative">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <span className="tag mb-4 inline-block">🌍 Explore the World</span>
              <h1 className="text-4xl sm:text-6xl font-black text-white font-['Outfit'] mb-4">Top Travel Destinations</h1>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">Handpicked destinations for every kind of traveller</p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          {/* Region filters */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {['All', 'Asia', 'Europe', 'Americas', 'Africa', 'Middle East', 'Oceania', 'India'].map(r => (
              <button key={r} className="flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold glass hover:bg-indigo-500/20 hover:text-indigo-300 transition-all text-white/70 border border-white/10">{r}</button>
            ))}
          </div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...trendingDestinations, ...trendingDestinations].map((dest, i) => {
              const id = dest.id * 100 + i
              const wishlisted = isWishlisted(id)
              return (
                <motion.div key={id} variants={staggerItem} whileHover={{ y: -8 }} className="group relative overflow-hidden rounded-2xl">
                  <Link to={`/destinations/${dest.city.toLowerCase()}`}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                      <img src={dest.image} alt={`Visit ${dest.city}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3"><span className="badge-hot text-xs">{dest.tag}</span></div>
                      <button onClick={(e) => { e.preventDefault(); wishlisted ? (removeItem(id), toast.success('Removed')) : (addItem({ ...dest, id }), toast.success('Saved ❤️')) }}
                        className="absolute top-3 right-3 w-8 h-8 glass rounded-lg flex items-center justify-center transition-all hover:scale-110">
                        <Heart className={`w-4 h-4 ${wishlisted ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <div className="flex items-center gap-1 mb-1">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="text-xs text-amber-400 font-semibold">{dest.rating}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white">{dest.city}</h3>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-white/60 flex items-center gap-1"><MapPin className="w-3 h-3" />{dest.country}</span>
                          <span className="text-sm font-bold text-indigo-300">from {dest.price}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </>
  )
}
