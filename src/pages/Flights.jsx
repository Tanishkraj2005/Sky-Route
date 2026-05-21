import { useState } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Plane, Clock, Wifi, Luggage, ChevronDown, Filter, Star, ArrowUpDown, SlidersHorizontal, Info } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import BookingWidget from '../components/BookingWidget.jsx'
import { scrollReveal } from '../animations/variants.js'
import { indianCities, internationalCities } from '../data/mockData.js'

const allCities = [...indianCities, ...internationalCities]

const mockFlights = [
  { id: 1, airline: 'IndiGo', code: '6E-2341', from: 'DEL', to: 'DXB', dep: '06:30', arr: '09:15', duration: '3h 45m', stops: 'Non-stop', price: 12499, baggage: '15 Kg', rating: 4.5, class: 'Economy' },
  { id: 2, airline: 'Air India', code: 'AI-976', from: 'DEL', to: 'DXB', dep: '10:45', arr: '13:30', duration: '3h 45m', stops: 'Non-stop', price: 14299, baggage: '23 Kg', rating: 4.7, class: 'Economy' },
  { id: 3, airline: 'Emirates', code: 'EK-514', from: 'DEL', to: 'DXB', dep: '14:20', arr: '17:05', duration: '3h 45m', stops: 'Non-stop', price: 18999, baggage: '30 Kg', rating: 4.9, class: 'Economy' },
  { id: 4, airline: 'SpiceJet', code: 'SG-22', from: 'DEL', to: 'DXB', dep: '18:00', arr: '22:30', duration: '4h 30m', stops: '1 Stop', price: 9899, baggage: '15 Kg', rating: 4.2, class: 'Economy' },
  { id: 5, airline: 'Vistara', code: 'UK-202', from: 'DEL', to: 'DXB', dep: '22:15', arr: '02:30+1', duration: '4h 15m', stops: 'Non-stop', price: 16499, baggage: '20 Kg', rating: 4.8, class: 'Economy' },
  // BOM -> SIN
  { id: 6, airline: 'Air India', code: 'AI-388', from: 'BOM', to: 'SIN', dep: '08:00', arr: '14:30', duration: '5h 30m', stops: 'Non-stop', price: 14999, baggage: '23 Kg', rating: 4.7, class: 'Economy' },
  { id: 7, airline: 'IndiGo', code: '6E-78', from: 'BOM', to: 'SIN', dep: '13:15', arr: '19:50', duration: '5h 35m', stops: 'Non-stop', price: 12299, baggage: '15 Kg', rating: 4.5, class: 'Economy' },
  // BLR -> BKK
  { id: 8, airline: 'SpiceJet', code: 'SG-55', from: 'BLR', to: 'BKK', dep: '09:45', arr: '14:00', duration: '4h 15m', stops: 'Non-stop', price: 11299, baggage: '15 Kg', rating: 4.2, class: 'Economy' },
  { id: 9, airline: 'Thai Airways', code: 'TG-342', from: 'BLR', to: 'BKK', dep: '20:30', arr: '00:45+1', duration: '4h 15m', stops: 'Non-stop', price: 13499, baggage: '30 Kg', rating: 4.8, class: 'Economy' },
  // MAA -> CMB
  { id: 10, airline: 'IndiGo', code: '6E-721', from: 'MAA', to: 'CMB', dep: '07:00', arr: '08:20', duration: '1h 20m', stops: 'Non-stop', price: 6499, baggage: '15 Kg', rating: 4.5, class: 'Economy' },
  // DEL -> LHR
  { id: 11, airline: 'British Airways', code: 'BA-256', from: 'DEL', to: 'LHR', dep: '02:20', arr: '07:35', duration: '9h 15m', stops: 'Non-stop', price: 38999, baggage: '30 Kg', rating: 4.8, class: 'Economy' },
  { id: 12, airline: 'Air India', code: 'AI-162', from: 'DEL', to: 'LHR', dep: '14:30', arr: '20:05', duration: '9h 35m', stops: 'Non-stop', price: 34999, baggage: '23 Kg', rating: 4.6, class: 'Economy' },
  // BOM -> JFK
  { id: 13, airline: 'Air India', code: 'AI-191', from: 'BOM', to: 'JFK', dep: '01:00', arr: '07:30', duration: '16h 30m', stops: 'Non-stop', price: 55999, baggage: '23 Kg', rating: 4.7, class: 'Economy' },
]

const airlineColors = { IndiGo: '#1A1A6E', 'Air India': '#C8102E', Emirates: '#C8102E', SpiceJet: '#FF0000', Vistara: '#702F8A' }

function FlightCard({ flight }) {
  const [expanded, setExpanded] = useState(false)
  const navigate = useNavigate()
  
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden mb-4">
      <div className="p-5">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
          {/* Airline */}
          <div className="flex items-center gap-3 min-w-[140px]">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ background: `${airlineColors[flight.airline] || '#6366f1'}22`, border: `1px solid ${airlineColors[flight.airline] || '#6366f1'}44` }}>
              <Plane className="w-5 h-5" style={{ color: airlineColors[flight.airline] || '#6366f1' }} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">{flight.airline}</p>
              <p className="text-xs text-white/40">{flight.code}</p>
            </div>
          </div>

          {/* Times */}
          <div className="flex items-center gap-4 flex-1">
            <div className="text-center">
              <div className="text-2xl font-black text-white">{flight.dep}</div>
              <div className="text-xs text-white/50">{flight.from}</div>
            </div>
            <div className="flex flex-col items-center flex-1 mx-2">
              <div className="text-xs text-white/40 mb-1">{flight.duration}</div>
              <div className="flex items-center w-full gap-1">
                <div className="h-px flex-1 bg-white/20" />
                {flight.stops !== 'Non-stop' ? <div className="w-2 h-2 rounded-full bg-amber-400 border border-amber-400" /> : null}
                <div className="h-px flex-1 bg-indigo-400" />
                <div className="w-0 h-0 border-l-[6px] border-l-indigo-400 border-y-[4px] border-y-transparent" />
              </div>
              <div className={`text-xs mt-1 font-semibold ${flight.stops === 'Non-stop' ? 'text-green-400' : 'text-amber-400'}`}>{flight.stops}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-white">{flight.arr}</div>
              <div className="text-xs text-white/50">{flight.to}</div>
            </div>
          </div>

          {/* Details */}
          <div className="flex items-center gap-4 text-xs text-white/50">
            <div className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5" />{flight.baggage}</div>
            <div className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400" />{flight.rating}</div>
          </div>

          {/* Price & Book */}
          <div className="text-right min-w-[120px]">
            <div className="text-2xl font-black text-white">₹{flight.price.toLocaleString()}</div>
            <div className="text-xs text-white/40 mb-3">per person</div>
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }} 
              onClick={() => navigate(`/flights/book/${flight.id}`)}
              className="btn-primary text-sm py-2 px-5 w-full">
              Book Now
            </motion.button>
          </div>
        </div>

        <button onClick={() => setExpanded(!expanded)} className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 mt-3 transition-colors">
          Flight details <ChevronDown className={`w-3 h-3 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>

        {expanded && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-white/10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              {[['Flight', flight.code], ['Class', flight.class], ['Baggage', flight.baggage], ['Meal', 'Available']].map(([k, v]) => (
                <div key={k}><p className="text-xs text-white/40 mb-1">{k}</p><p className="text-white font-semibold">{v}</p></div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default function Flights() {
  const [searchParams] = useSearchParams()
  const [sortBy, setSortBy] = useState('price')
  const [maxPrice, setMaxPrice] = useState(50000)
  
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const hasSearched = Boolean(from && to)

  const fromCity = allCities.find(c => c.code === from)
  const toCity = allCities.find(c => c.code === to)
  const fromLabel = fromCity?.name || from
  const toLabel = toCity?.name || to

  const baseFlights = hasSearched
    ? mockFlights.filter(f => f.from === from && f.to === to)
    : mockFlights

  const displayFlights = hasSearched && baseFlights.length === 0
    ? [
        { id: 101, airline: 'IndiGo', code: '6E-101', from, to, dep: '06:15', arr: '09:30', duration: '3h 15m', stops: 'Non-stop', price: 8999, baggage: '15 Kg', rating: 4.4, class: 'Economy' },
        { id: 102, airline: 'Air India', code: 'AI-201', from, to, dep: '12:00', arr: '15:45', duration: '3h 45m', stops: 'Non-stop', price: 10499, baggage: '23 Kg', rating: 4.6, class: 'Economy' },
        { id: 103, airline: 'SpiceJet', code: 'SG-301', from, to, dep: '18:30', arr: '22:00', duration: '3h 30m', stops: '1 Stop', price: 7299, baggage: '15 Kg', rating: 4.2, class: 'Economy' },
      ]
    : baseFlights

  const sorted = [...displayFlights].sort((a, b) =>
    sortBy === 'price' ? a.price - b.price : sortBy === 'rating' ? b.rating - a.rating : a.duration.localeCompare(b.duration)
  ).filter(f => f.price <= maxPrice)

  return (
    <>
      <SEOHead
        title={hasSearched ? `Flights from ${from} to ${to} - Cheap Flight Tickets` : `Book Cheap Flight Tickets Online - Compare 400+ Airlines`}
        description={hasSearched ? `Book cheap flights from ${from} to ${to}. Compare fares from 400+ airlines. Best prices guaranteed on SkyRoute.` : `Search and book cheap domestic & international flight tickets. Compare 400+ airlines, get best deals & instant confirmation on SkyRoute.`}
        keywords={hasSearched ? `flights ${from} to ${to}, cheap flights, flight tickets, airline booking, cheap airfare` : `flight tickets, cheap flights India, book flights online, international flights, domestic flights, airfare deals`}
        canonicalUrl={hasSearched ? `https://skyroute.in/flights/search?from=${from}&to=${to}` : 'https://skyroute.in/flights'}
        breadcrumbs={[{ name: 'Flights', url: '/flights' }]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        {/* Search Bar */}
        <div className="bg-gradient-to-b from-indigo-900/30 to-transparent py-8 px-4">
          <div className="max-w-7xl mx-auto"><BookingWidget forceTab="flights" hideTabs /></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
              <div className="glass-card p-5 sticky top-24">
                <div className="flex items-center gap-2 mb-5">
                  <SlidersHorizontal className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-bold text-white">Filters</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-bold text-white/60 uppercase tracking-wider mb-3">Max Price</p>
                    <input type="range" min={5000} max={100000} step={1000} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-indigo-500" />
                    <p className="text-sm text-indigo-300 mt-1">Up to ₹{maxPrice.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/60 uppercase tracking-wider mb-3">Stops</p>
                    {['Non-stop', '1 Stop', '2+ Stops'].map(s => (
                      <label key={s} className="flex items-center gap-2 mb-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="accent-indigo-500" />
                        <span className="text-sm text-white/70">{s}</span>
                      </label>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/60 uppercase tracking-wider mb-3">Airlines</p>
                    {['IndiGo', 'Air India', 'Emirates', 'SpiceJet', 'Vistara'].map(a => (
                      <label key={a} className="flex items-center gap-2 mb-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="accent-indigo-500" />
                        <span className="text-sm text-white/70">{a}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Results */}
            <main className="flex-1">
              <div className="flex items-center justify-between mb-5">
                <p className="text-white font-semibold">
                  {hasSearched ? `${sorted.length} flights from ${fromLabel} to ${toLabel}` : `${sorted.length} available flights`}
                </p>
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-white/40" />
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                    className="input-dark text-sm w-auto py-2 px-3">
                    <option value="price" className="bg-[#0a0a1a]">Lowest Price</option>
                    <option value="rating" className="bg-[#0a0a1a]">Highest Rating</option>
                    <option value="duration" className="bg-[#0a0a1a]">Shortest Duration</option>
                  </select>
                </div>
              </div>
              {sorted.length > 0 ? (
                sorted.map(f => <FlightCard key={f.id} flight={f} />)
              ) : (
                <div className="glass-card p-10 text-center">
                  <Info className="w-10 h-10 text-indigo-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No flights found</h3>
                  <p className="text-white/60">Try adjusting your filters or search criteria.</p>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  )
}
