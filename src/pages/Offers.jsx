import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Tag, Copy, Clock } from 'lucide-react'
import { currentOffers } from '../data/mockData.js'
import SEOHead from '../seo/SEOHead.jsx'
import { scrollReveal, staggerContainer, staggerItem } from '../animations/variants.js'
import toast from 'react-hot-toast'

const allOffers = [
  ...currentOffers,
  { id: 4, title: '₹500 Cashback', description: 'On bus bookings above ₹1000', code: 'SKYBUS500', category: 'Buses', bgGradient: 'from-green-600 to-teal-600', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80', validity: '2024-08-15' },
  { id: 5, title: 'Train Saver', description: 'Extra ₹200 off on Tatkal bookings', code: 'SKYTRAIN200', category: 'Trains', bgGradient: 'from-blue-600 to-indigo-600', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=80', validity: '2024-07-20' },
  { id: 6, title: 'Cab Deal', description: '25% off on airport transfers', code: 'SKYCAB25', category: 'Cabs', bgGradient: 'from-yellow-500 to-amber-600', image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80', validity: '2024-09-30' },
]

function OfferCard({ offer }) {
  const copyCode = () => {
    navigator.clipboard.writeText(offer.code)
    toast.success(`Coupon "${offer.code}" copied!`)
  }
  return (
    <motion.div variants={staggerItem} className="glass-card overflow-hidden group card-hover">
      <div className="relative aspect-video overflow-hidden rounded-t-2xl">
        <img src={offer.image} alt={offer.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className={`absolute inset-0 bg-gradient-to-br ${offer.bgGradient} opacity-60`} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <p className="text-3xl font-black">{offer.title}</p>
            <p className="text-sm opacity-90">{offer.description}</p>
          </div>
        </div>
        <div className="absolute top-3 right-3"><span className="tag">{offer.category}</span></div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-white/50">
            <Clock className="w-3.5 h-3.5" />
            Valid till: {offer.validity}
          </div>
        </div>
        <div className="flex items-center gap-3 mt-4">
          <div className="flex-1 font-mono text-sm text-indigo-300 glass px-4 py-2.5 rounded-xl border border-dashed border-indigo-500/40 text-center font-bold tracking-widest">
            {offer.code}
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={copyCode}
            className="btn-primary text-sm py-2.5 px-4 flex items-center gap-2">
            <Copy className="w-4 h-4" /> Copy
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Offers() {
  return (
    <>
      <SEOHead
        title="Exclusive Travel Offers & Deals - Discount Coupons on Flights, Hotels"
        description="Grab the best travel deals and discount coupons on SkyRoute. Save big on flights, hotels, holidays, trains, and buses. Limited time offers, grab now!"
        keywords="travel offers, flight deals, hotel discounts, holiday coupons, travel promo codes, discount codes, travel vouchers"
        canonicalUrl="https://skyroute.in/offers"
        breadcrumbs={[{ name: 'Offers & Deals', url: '/offers' }]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="bg-gradient-to-br from-amber-900/30 via-orange-900/20 to-red-900/20 py-16 px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag mb-4 inline-block">🔥 Limited Time</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white font-['Outfit'] mb-3">Exclusive Deals & Offers</h1>
            <p className="text-white/60">Save more on every trip with our handpicked deals</p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {['All Offers', 'Flights', 'Hotels', 'Holidays', 'Trains', 'Buses', 'Cabs'].map(cat => (
              <button key={cat} className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium glass hover:bg-indigo-500/20 hover:text-indigo-300 transition-all text-white/70 border border-white/10">
                {cat}
              </button>
            ))}
          </div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allOffers.map(offer => <OfferCard key={offer.id} offer={offer} />)}
          </motion.div>
        </div>
      </div>
    </>
  )
}
