import { motion } from 'framer-motion'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Bus, Clock, Star, ArrowRight } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import BookingWidget from '../components/BookingWidget.jsx'
import { popularBuses } from '../data/mockData.js'
import { scrollReveal, staggerContainer, staggerItem } from '../animations/variants.js'

export default function Buses() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const date = searchParams.get('date')

  const baseBuses = from && to
    ? popularBuses.filter(b => 
        b.from.toLowerCase().includes(from.toLowerCase()) && 
        b.to.toLowerCase().includes(to.toLowerCase())
      )
    : popularBuses

  const displayBuses = (from && to && baseBuses.length === 0)
    ? [
        { id: 101, operator: 'IntrCity SmartBus', from: from, to: to, departureTime: '21:00', arrivalTime: '06:00', duration: '9h 00m', price: '₹950', type: 'Volvo A/C Sleeper (2+1)', rating: 4.7 },
        { id: 102, operator: 'Zingbus', from: from, to: to, departureTime: '22:30', arrivalTime: '08:00', duration: '9h 30m', price: '₹850', type: 'A/C Sleeper', rating: 4.6 },
        { id: 103, operator: 'National Travels', from: from, to: to, departureTime: '20:00', arrivalTime: '05:30', duration: '9h 30m', price: '₹750', type: 'Non-A/C Sleeper', rating: 4.2 }
      ]
    : baseBuses

  return (
    <>
      <SEOHead title="Book Bus Tickets Online - Lowest Fares Across India" description="Book bus tickets online at lowest prices on SkyRoute. Compare Volvo, AC & Non-AC buses. Confirmed seats, instant e-tickets & multiple operators across India." keywords="bus tickets online, book bus india, volvo bus booking, AC bus, sleeper bus, online bus reservation, bus operators" canonicalUrl="https://skyroute.in/buses" breadcrumbs={[{ name: 'Buses', url: '/buses' }]} />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="bg-gradient-to-b from-green-900/20 to-transparent py-8 px-4">
          <div className="max-w-7xl mx-auto"><BookingWidget forceTab="buses" hideTabs /></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <motion.div {...scrollReveal} className="mb-8">
            <h1 className="text-3xl font-black text-white font-['Outfit']">
              {from && to ? `Buses from ${from} to ${to}` : 'Top Bus Routes'}
            </h1>
            <p className="text-white/60 mt-2">
              {from && to ? `Showing buses${date ? ` on ${date}` : ''} — travel with premium operators across India` : 'Travel with premium operators across India.'}
            </p>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {displayBuses.map(bus => (
              <motion.div key={bus.id} variants={staggerItem} className="glass-card p-6 group hover:border-green-500/30 transition-all cursor-pointer" onClick={() => navigate(`/buses/book/${bus.id}`)}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Bus className="w-5 h-5 text-green-400" />
                      {bus.operator}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-mono text-white/50 glass px-2 py-1 rounded inline-block">{bus.type}</span>
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded">
                        <Star className="w-3 h-3 fill-amber-400" /> {bus.rating}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6 relative">
                  <div className="text-left w-1/3">
                    <p className="text-2xl font-black text-white">{bus.departureTime}</p>
                    <p className="text-sm text-white/60">{bus.from}</p>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center relative">
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent absolute top-1/2 -translate-y-1/2" />
                    <div className="glass px-3 py-1 rounded-full text-xs text-white/60 flex items-center gap-1 relative z-10 bg-[#0a0a1a]">
                      <Clock className="w-3 h-3" /> {bus.duration}
                    </div>
                  </div>

                  <div className="text-right w-1/3">
                    <p className="text-2xl font-black text-white">{bus.arrivalTime}</p>
                    <p className="text-sm text-white/60">{bus.to}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-2xl font-black text-white">{bus.price}</span>
                  <button onClick={(e) => { e.stopPropagation(); navigate(`/buses/book/${bus.id}`); }} className="btn-primary bg-gradient-to-r from-green-600 to-teal-600 text-sm py-2 px-6 flex items-center gap-2 group-hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                    Select Seats <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}
