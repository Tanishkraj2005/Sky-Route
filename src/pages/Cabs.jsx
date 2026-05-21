import { motion } from 'framer-motion'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Car, Users, CheckCircle, ArrowRight } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import BookingWidget from '../components/BookingWidget.jsx'
import { popularCabs } from '../data/mockData.js'
import { scrollReveal, staggerContainer, staggerItem } from '../animations/variants.js'

export default function Cabs() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const date = searchParams.get('date')

  const displayCabs = to
    ? popularCabs.map(cab => {
        const basePrice = parseInt(cab.price.replace('₹', '').replace(',', ''))
        const multiplier = to.toLowerCase() === 'pune' ? 0.7 : 1.5
        const customPrice = Math.round(basePrice * multiplier)
        return {
          ...cab,
          price: `₹${customPrice.toLocaleString()}`,
          includes: `${from || 'Your location'} to ${to} • Tolls Extra`
        }
      })
    : popularCabs

  return (
    <>
      <SEOHead title="Book Cabs & Airport Transfers Online - Outstation Cab Booking" description="Book airport transfers, local and outstation cabs at best prices on SkyRoute. AC cabs, professional drivers, transparent pricing. Book your ride in minutes!" keywords="cab booking, airport transfer, outstation cab, local cab, taxi booking online, car hire india, cab service" canonicalUrl="https://skyroute.in/cabs" breadcrumbs={[{ name: 'Cabs', url: '/cabs' }]} />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="bg-gradient-to-b from-yellow-900/20 to-transparent py-8 px-4">
          <div className="max-w-7xl mx-auto"><BookingWidget forceTab="cabs" hideTabs /></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <motion.div {...scrollReveal} className="mb-8">
            <h1 className="text-3xl font-black text-white font-['Outfit']">
              {to ? `Cabs to ${to}` : 'Premium Outstation Cabs'}
            </h1>
            <p className="text-white/60 mt-2">
              {to ? `Showing available cabs${date ? ` on ${date}` : ''} — book reliable rides with expert drivers` : 'Book reliable outstation rides with expert drivers.'}
            </p>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayCabs.map(cab => (
              <motion.div key={cab.id} variants={staggerItem} className="glass-card overflow-hidden group flex flex-col">
                <div className="h-40 overflow-hidden relative">
                  <img src={cab.image} alt={cab.type} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12122a] to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white font-bold text-lg">{cab.type}</div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="text-sm text-white/70 font-medium mb-3">{cab.models}</div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-xs glass px-2 py-1 rounded flex items-center gap-1 text-yellow-300"><Users className="w-3 h-3" /> {cab.seats} Seats</span>
                    <span className="text-xs glass px-2 py-1 rounded flex items-center gap-1 text-white/80"><CheckCircle className="w-3 h-3 text-green-400" /> AC</span>
                  </div>

                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-2xl font-black text-white">{cab.price}</span>
                    </div>
                    <p className="text-xs text-white/40 mb-4">{cab.includes}</p>
                    
                    <button onClick={() => navigate(`/cabs/book/${cab.id}`)} className="btn-primary w-full bg-gradient-to-r from-yellow-600 to-orange-600 text-sm py-2.5 flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                      Book Ride <ArrowRight className="w-4 h-4" />
                    </button>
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
