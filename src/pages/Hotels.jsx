import { motion } from 'framer-motion'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { Star, MapPin, Wifi, Coffee, Dumbbell, Waves } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import BookingWidget from '../components/BookingWidget.jsx'
import { featuredHotels } from '../data/mockData.js'
import { scrollReveal, staggerContainer, staggerItem } from '../animations/variants.js'

const amenityIcons = { WiFi: Wifi, Pool: Waves, Gym: Dumbbell, Restaurant: Coffee }

function HotelCard({ hotel }) {
  const navigate = useNavigate()
  return (
    <motion.div variants={staggerItem} whileHover={{ y: -6 }} className="glass-card overflow-hidden group">
      <div className="relative aspect-video overflow-hidden rounded-t-2xl">
        <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute top-3 left-3"><span className="badge-deal">{hotel.discount}</span></div>
        <div className="absolute top-3 right-3 glass rounded-lg px-2 py-1 text-xs font-semibold text-amber-300">{hotel.category}</div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-base font-bold text-white leading-tight">{hotel.name}</h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-bold text-amber-400">{hotel.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-white/50 text-xs mb-3">
          <MapPin className="w-3 h-3" />{hotel.city} • {hotel.reviews.toLocaleString()} reviews
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {hotel.amenities.map(a => <span key={a} className="text-xs glass px-2 py-0.5 rounded-lg text-white/60">{a}</span>)}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-black text-white">{hotel.price}</span>
            <span className="text-xs text-white/50 ml-1">/night</span>
          </div>
          <motion.button onClick={() => navigate(`/hotels/book/${hotel.id}`)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary text-sm py-2 px-4">
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

const allHotels = [...featuredHotels, ...featuredHotels.map(h => ({ ...h, id: h.id + 100 }))]

export default function Hotels() {
  const [searchParams] = useSearchParams()
  const searchCity = searchParams.get('city')
  const isSearch = !!searchCity

  const filteredHotels = isSearch
    ? allHotels.filter(h => h.city.toLowerCase().includes(searchCity.toLowerCase()))
    : allHotels

  return (
    <>
      <SEOHead
        title={isSearch ? `Hotels in ${searchCity} - Best Deals & Reviews` : `Book Hotels Online - Best Hotel Deals in India & Abroad`}
        description={isSearch ? `Find & book the best hotels in ${searchCity}. Compare prices, read reviews & get lowest rates. Luxury, budget & boutique hotels available.` : `Book hotels at the best prices on SkyRoute. Compare 5 lakh+ hotels with ratings, photos, amenities. Best deals on luxury hotels, budget stays & beach resorts.`}
        keywords={isSearch ? `hotels in ${searchCity}, cheap hotels ${searchCity}, ${searchCity} hotel booking` : `hotel booking, cheap hotels india, luxury hotels, budget hotels, beach resort, boutique hotel, hotel deals`}
        canonicalUrl={isSearch ? `https://skyroute.in/hotels?city=${searchCity}` : 'https://skyroute.in/hotels'}
        breadcrumbs={[{ name: 'Hotels', url: '/hotels' }]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="bg-gradient-to-b from-indigo-900/30 to-transparent py-8 px-4">
          <div className="max-w-7xl mx-auto"><BookingWidget forceTab="hotels" hideTabs /></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <motion.div {...scrollReveal} className="mb-8">
            <h1 className="text-3xl font-black text-white font-['Outfit']">
              {isSearch ? `Hotels in ${searchCity}` : 'Top Hotels & Resorts'}
            </h1>
            <p className="text-white/60 mt-2">
              {isSearch ? `Showing best properties matching your search criteria` : 'Discover handpicked luxury stays at the best prices'}
            </p>
          </motion.div>
          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {['All', 'Luxury', '5 Star', 'Budget', 'Beach Resort', 'Mountain', 'Boutique', 'Heritage'].map(cat => (
              <button key={cat} className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium glass hover:bg-indigo-500/20 hover:text-indigo-300 transition-all text-white/70 border border-white/10">
                {cat}
              </button>
            ))}
          </div>
          {filteredHotels.length > 0 ? (
            <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </motion.div>
          ) : (
            <motion.div {...scrollReveal} className="glass-card p-16 text-center rounded-3xl">
              <div className="text-6xl mb-4">🏨</div>
              <h3 className="text-2xl font-bold text-white mb-2">No hotels found in "{searchCity}"</h3>
              <p className="text-white/60 mb-6">We couldn't find any hotels matching your search. Try a different city like Dubai, Mumbai, Singapore, or Maldives.</p>
              <button onClick={() => window.history.pushState({}, '', '/hotels')} className="btn-primary px-6 py-3">
                View All Hotels
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}
