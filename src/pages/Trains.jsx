import { motion } from 'framer-motion'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Train, Clock, ArrowRight } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import BookingWidget from '../components/BookingWidget.jsx'
import { popularTrains } from '../data/mockData.js'
import { scrollReveal, staggerContainer, staggerItem } from '../animations/variants.js'

export default function Trains() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const date = searchParams.get('date')

  const baseTrains = from && to
    ? popularTrains.filter(t => 
        t.from.toLowerCase().includes(from.toLowerCase()) && 
        t.to.toLowerCase().includes(to.toLowerCase())
      )
    : popularTrains

  const displayTrains = (from && to && baseTrains.length === 0)
    ? [
        { id: 101, name: 'Duronto Express', number: '12260', from: from, to: to, departureTime: '12:30', arrivalTime: '21:00', duration: '8h 30m', price: '₹1,450', classes: ['3A', '2A', 'SL'], type: 'Superfast' },
        { id: 102, name: 'Vande Bharat Exp', number: '22436', from: from, to: to, departureTime: '06:00', arrivalTime: '14:00', duration: '8h 00m', price: '₹1,890', classes: ['CC', 'EC'], type: 'Premium' },
        { id: 103, name: 'Garib Rath Express', number: '12910', from: from, to: to, departureTime: '16:15', arrivalTime: '02:45', duration: '10h 30m', price: '₹850', classes: ['3A'], type: 'Express' }
      ]
    : baseTrains

  return (
    <>
      <SEOHead title="Book Train Tickets Online - IRCTC Railway Booking at Best Fares" description="Book confirmed train tickets at best prices on SkyRoute. Check seat availability, PNR status, train schedule & get instant confirmation. All major trains covered." keywords="train booking, train tickets online, IRCTC booking, railway reservation, PNR status, train schedule, sleeper ticket, AC ticket" canonicalUrl="https://skyroute.in/trains" breadcrumbs={[{ name: 'Trains', url: '/trains' }]} />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="bg-gradient-to-b from-cyan-900/20 to-transparent py-8 px-4">
          <div className="max-w-7xl mx-auto"><BookingWidget forceTab="trains" hideTabs /></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <motion.div {...scrollReveal} className="mb-8">
            <h1 className="text-3xl font-black text-white font-['Outfit']">
              {from && to ? `Trains from ${from} to ${to}` : 'Popular Train Routes'}
            </h1>
            <p className="text-white/60 mt-2">
              {from && to ? `Showing available trains${date ? ` on ${date}` : ''} — book IRCTC authorised tickets with zero convenience fee` : 'Book IRCTC authorised train tickets with zero convenience fee'}
            </p>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {displayTrains.map(train => (
              <motion.div key={train.id} variants={staggerItem} className="glass-card p-6 group hover:border-cyan-500/30 transition-all cursor-pointer" onClick={() => navigate(`/trains/book/${train.id}`)}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Train className="w-5 h-5 text-cyan-400" />
                      {train.name}
                    </h3>
                    <span className="text-xs font-mono text-white/50 glass px-2 py-1 rounded mt-1.5 inline-block">#{train.number}</span>
                  </div>
                  <span className="badge-deal bg-cyan-500/20 text-cyan-300 border border-cyan-500/20">{train.type}</span>
                </div>

                <div className="flex items-center justify-between mb-6 relative">
                  <div className="text-left z-10 w-1/3">
                    <p className="text-2xl font-black text-white">{train.departureTime}</p>
                    <p className="text-sm text-white/60">{train.from}</p>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center relative z-0">
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent absolute top-1/2 -translate-y-1/2" />
                    <div className="glass px-3 py-1 rounded-full text-xs text-white/60 flex items-center gap-1 z-10 bg-transparent">
                      <Clock className="w-3 h-3" /> {train.duration}
                    </div>
                  </div>

                  <div className="text-right z-10 w-1/3">
                    <p className="text-2xl font-black text-white">{train.arrivalTime}</p>
                    <p className="text-sm text-white/60">{train.to}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <div className="flex gap-1.5 mb-1.5">
                      {train.classes.map(c => <span key={c} className="text-[10px] uppercase font-bold text-cyan-200 bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">{c}</span>)}
                    </div>
                    <span className="text-xl font-black text-white">{train.price}</span>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); navigate(`/trains/book/${train.id}`); }} className="btn-primary bg-gradient-to-r from-cyan-600 to-blue-600 text-sm py-2 px-6 flex items-center gap-2 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                    Book <ArrowRight className="w-4 h-4" />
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
