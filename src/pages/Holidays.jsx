import { motion } from 'framer-motion'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Clock, Star, Check } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { holidayPackages } from '../data/mockData.js'
import { scrollReveal, staggerContainer, staggerItem } from '../animations/variants.js'
import BookingWidget from '../components/BookingWidget.jsx'

export default function Holidays() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const to = searchParams.get('to')
  const date = searchParams.get('date')

  const basePackages = to
    ? holidayPackages.filter(p => p.title.toLowerCase().includes(to.toLowerCase()))
    : holidayPackages

  const displayPackages = (to && basePackages.length === 0)
    ? [
        {
          id: 101,
          title: `${to} Explorer Tour`,
          image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80',
          price: '₹34,999',
          originalPrice: '₹48,999',
          duration: '5 Nights / 6 Days',
          includes: ['Hotel Stay', 'Daily Meals', 'Sightseeing Transfers', 'Tour Guide'],
          rating: 4.8,
          reviews: 142,
          tag: 'Tailor Made',
        }
      ]
    : basePackages

  return (
    <>
      <SEOHead
        title="Holiday Packages - Best Tour Packages at Lowest Prices in India"
        description="Book all-inclusive holiday packages from India. Europe, Bali, Dubai, Maldives, Kerala & more. Best prices with flights, hotels and transfers included. Book now!"
        keywords="holiday packages india, tour packages, international holiday packages, bali package, dubai package, europe tour, honeymoon packages, family holiday"
        canonicalUrl="https://skyroute.in/holidays"
        breadcrumbs={[{ name: 'Holiday Packages', url: '/holidays' }]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        {/* Search Bar */}
        <div className="bg-gradient-to-b from-[#1e1b4b]/30 to-transparent py-8 px-4">
          <div className="max-w-7xl mx-auto"><BookingWidget forceTab="holidays" hideTabs /></div>
        </div>

        {/* Hero Banner */}
        <div className="relative py-12 px-4 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80" alt="Holidays" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a]/70 to-[#0a0a1a]" />
          <div className="relative max-w-7xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="tag mb-4 inline-block">🌴 {to ? `Custom tours to ${to}` : 'Best Sellers'}</span>
              <h1 className="text-4xl sm:text-6xl font-black text-white font-['Outfit'] mb-4">
                {to ? `Holidays in ${to}` : 'Dream Holiday Packages'}
              </h1>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                {to ? `Find handcrafted, budget-friendly and luxury tours for your trip to ${to}.` : 'All-inclusive holidays crafted for every type of traveller. Best prices guaranteed.'}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          {/* Category Filters */}
          <div className="flex gap-3 overflow-x-auto pb-4 mb-10 scrollbar-none">
            {['All Packages', 'Beach', 'Adventure', 'Honeymoon', 'Family', 'Cultural', 'Wildlife', 'Luxury', 'Budget'].map(cat => (
              <button key={cat} className="flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold glass hover:bg-indigo-500/20 hover:text-indigo-300 transition-all text-white/70 border border-white/10">
                {cat}
              </button>
            ))}
          </div>

          {/* Packages Grid */}
          <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayPackages.map(pkg => (
              <motion.div key={pkg.id} variants={staggerItem} whileHover={{ y: -6 }} className="glass-card overflow-hidden group">
                <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute top-3 left-3"><span className="badge-hot">{pkg.tag}</span></div>
                  <div className="absolute bottom-3 right-3 glass rounded-xl px-3 py-1.5 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-indigo-400" />
                    <span className="text-xs font-semibold text-white">{pkg.duration}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-white mb-2">{pkg.title}</h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {pkg.includes.map(inc => (
                      <span key={inc} className="text-xs flex items-center gap-1 text-indigo-300">
                        <Check className="w-3 h-3" />{inc}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold text-amber-400">{pkg.rating}</span>
                    <span className="text-xs text-white/40">({pkg.reviews.toLocaleString()} reviews)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-black text-white">{pkg.price}</span>
                      <span className="text-xs text-white/40 line-through ml-2">{pkg.originalPrice}</span>
                    </div>
                    <motion.button onClick={() => navigate(`/holidays/book/${pkg.id}`)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-secondary text-sm py-2 px-4">
                      Explore
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}
