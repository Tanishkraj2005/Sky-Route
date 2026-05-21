import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Plane, Hotel, Train, Bus, Umbrella, Car,
  MapPin, Calendar, Users, ArrowRightLeft, Search,
  ChevronDown, Plus, Minus
} from 'lucide-react'
import { useSearchStore, useUIStore } from '../store/index.js'
import { indianCities, internationalCities } from '../data/mockData.js'

const allCities = [...indianCities, ...internationalCities]

const tabs = [
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'hotels', label: 'Hotels', icon: Hotel },
  { id: 'trains', label: 'Trains', icon: Train },
  { id: 'buses', label: 'Buses', icon: Bus },
  { id: 'holidays', label: 'Holidays', icon: Umbrella },
  { id: 'cabs', label: 'Cabs', icon: Car },
]

function CityDropdown({ value, onChange, placeholder, excludeCity }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const filtered = allCities
    .filter(c => c.name !== excludeCity)
    .filter(c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.code.toLowerCase().includes(query.toLowerCase())
    )

  const selected = allCities.find(c => c.code === value)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all group"
      >
        {selected ? (
          <div>
            <div className="text-xl font-bold text-white">{selected.code}</div>
            <div className="text-xs text-white/60 truncate">{selected.name}</div>
          </div>
        ) : (
          <div>
            <div className="text-sm text-white/40">{placeholder}</div>
          </div>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-72 glass-dark rounded-2xl shadow-2xl overflow-hidden z-50 border border-white/10"
          >
            <div className="p-3 border-b border-white/10">
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search city or airport..."
                className="input-dark text-sm"
                autoFocus
              />
            </div>
            <div className="max-h-60 overflow-y-auto">
              {filtered.map(city => (
                <button
                  key={city.code}
                  onClick={() => { onChange(city.code); setOpen(false); setQuery('') }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/8 transition-all text-left"
                >
                  <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-sm font-bold text-indigo-400 flex-shrink-0">
                    {city.code}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{city.name}</p>
                    <p className="text-xs text-white/50 truncate">{city.airport}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function HotelCityDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const filtered = allCities.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.code.toLowerCase().includes(query.toLowerCase())
  )

  const selected = allCities.find(c => c.name.toLowerCase() === value?.toLowerCase())

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all group"
      >
        {selected ? (
          <div>
            <div className="text-base font-bold text-white">{selected.name}</div>
            <div className="text-xs text-white/60 truncate">{selected.airport}</div>
          </div>
        ) : value ? (
          <div>
            <div className="text-base font-bold text-white">{value}</div>
            <div className="text-xs text-white/60">Custom city</div>
          </div>
        ) : (
          <div className="text-sm text-white/40">Where are you going?</div>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-72 glass-dark rounded-2xl shadow-2xl overflow-hidden z-50 border border-white/10"
          >
            <div className="p-3 border-b border-white/10">
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search city..."
                className="input-dark text-sm"
                autoFocus
              />
            </div>
            <div className="max-h-60 overflow-y-auto">
              {filtered.length > 0 ? filtered.map(city => (
                <button
                  key={city.code}
                  onClick={() => { onChange(city.name); setOpen(false); setQuery('') }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/8 transition-all text-left"
                >
                  <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-sm font-bold text-indigo-400 flex-shrink-0">
                    {city.code}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{city.name}</p>
                    <p className="text-xs text-white/50 truncate">{city.airport}</p>
                  </div>
                </button>
              )) : (
                <p className="text-center text-white/40 text-sm py-6">No cities found</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function TravellerSelector({ travellers, setTravellers, travelClass, setTravelClass }) {
  const [open, setOpen] = useState(false)
  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)

  const total = adults + children + infants

  const Counter = ({ label, sub, count, onInc, onDec, min = 0 }) => (
    <div className="flex items-center justify-between py-3 border-b border-white/10">
      <div>
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="text-xs text-white/50">{sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onDec}
          disabled={count <= min}
          className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white disabled:opacity-30 hover:bg-white/10 transition-all"
        >
          <Minus className="w-3 h-3" />
        </button>
        <span className="text-white font-bold w-5 text-center">{count}</span>
        <button
          onClick={onInc}
          disabled={total >= 9}
          className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white disabled:opacity-30 hover:bg-white/10 transition-all"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>
    </div>
  )

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-white">{total} Traveller{total > 1 ? 's' : ''}</div>
            <div className="text-xs text-white/60">{travelClass}</div>
          </div>
          <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 w-72 glass-dark rounded-2xl shadow-2xl overflow-hidden z-50 border border-white/10 p-4"
          >
            <Counter label="Adults" sub="12+ years" count={adults} min={1}
              onInc={() => { setAdults(adults + 1); setTravellers(adults + 1 + children + infants) }}
              onDec={() => { setAdults(adults - 1); setTravellers(adults - 1 + children + infants) }}
            />
            <Counter label="Children" sub="2-12 years" count={children} min={0}
              onInc={() => { setChildren(children + 1); setTravellers(adults + children + 1 + infants) }}
              onDec={() => { setChildren(children - 1); setTravellers(adults + children - 1 + infants) }}
            />
            <Counter label="Infants" sub="Under 2 years" count={infants} min={0}
              onInc={() => { setInfants(infants + 1); setTravellers(adults + children + infants + 1) }}
              onDec={() => { setInfants(infants - 1); setTravellers(adults + children + infants - 1) }}
            />
            <div className="mt-4">
              <p className="text-xs font-bold text-white/60 uppercase tracking-wider mb-3">Travel Class</p>
              <div className="grid grid-cols-2 gap-2">
                {['Economy', 'Premium Economy', 'Business', 'First Class'].map(cls => (
                  <button
                    key={cls}
                    onClick={() => setTravelClass(cls)}
                    className={`text-xs py-2 px-3 rounded-xl border transition-all ${
                      travelClass === cls
                        ? 'bg-indigo-500/25 border-indigo-500 text-indigo-300'
                        : 'border-white/10 text-white/60 hover:border-white/30'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="btn-primary w-full mt-4 text-sm py-2.5"
            >
              Done
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function BookingWidget({ forceTab, hideTabs }) {
  const { activeBookingTab: globalActiveTab, setActiveBookingTab } = useUIStore()
  const { flightSearch, setFlightSearch, hotelSearch, setHotelSearch } = useSearchStore()
  const navigate = useNavigate()

  const activeBookingTab = forceTab || globalActiveTab

  const [tripType, setTripType] = useState('one-way')
  const [travellers, setTravellers] = useState(1)
  const [travelClass, setTravelClass] = useState('Economy')
  const [genericFrom, setGenericFrom] = useState('')
  const [genericTo, setGenericTo] = useState('')
  const [genericDate, setGenericDate] = useState('')

  const handleFlightSearch = () => {
    if (!flightSearch.from || !flightSearch.to) return
    navigate(`/flights/search?from=${flightSearch.from}&to=${flightSearch.to}&date=${flightSearch.departDate}&travellers=${travellers}&class=${travelClass}`)
  }

  const swapCities = () => {
    setFlightSearch({ from: flightSearch.to, to: flightSearch.from })
  }

  return (
    <div className="glass-dark rounded-3xl p-6 shadow-2xl border border-white/10 w-full max-w-5xl mx-auto">
      {/* Tabs */}
      {!hideTabs && (
        <div className="flex items-center gap-1 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveBookingTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 flex-shrink-0
                ${activeBookingTab === id
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                  : 'text-white/60 hover:text-white hover:bg-white/8'
                }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Flight Search */}
      {activeBookingTab === 'flights' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Trip Type */}
          <div className="flex items-center gap-4 mb-5">
            {['one-way', 'round-trip', 'multi-city'].map(type => (
              <label key={type} className="flex items-center gap-2 cursor-pointer group">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                  tripType === type ? 'border-indigo-500 bg-indigo-500' : 'border-white/30 group-hover:border-white/60'
                }`}>
                  {tripType === type && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                <input type="radio" value={type} checked={tripType === type} onChange={() => setTripType(type)} className="sr-only" />
                <span className={`text-sm capitalize transition-colors ${tripType === type ? 'text-white font-semibold' : 'text-white/60'}`}>
                  {type.replace('-', ' ')}
                </span>
              </label>
            ))}
          </div>

          {/* Search Fields */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* From */}
            <div className="md:col-span-3">
              <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Plane className="w-3 h-3" /> From
              </label>
              <CityDropdown
                value={flightSearch.from}
                onChange={(val) => setFlightSearch({ from: val })}
                placeholder="Departure city"
                excludeCity={allCities.find(c => c.code === flightSearch.to)?.name}
              />
            </div>

            {/* Swap button */}
            <div className="md:col-span-1 flex justify-center">
              <motion.button
                whileHover={{ rotate: 180, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={swapCities}
                className="w-10 h-10 glass rounded-xl flex items-center justify-center text-indigo-400 hover:text-white hover:bg-indigo-500/30 transition-all border border-white/10"
              >
                <ArrowRightLeft className="w-4 h-4" />
              </motion.button>
            </div>

            {/* To */}
            <div className="md:col-span-3">
              <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3 h-3" /> To
              </label>
              <CityDropdown
                value={flightSearch.to}
                onChange={(val) => setFlightSearch({ to: val })}
                placeholder="Destination city"
                excludeCity={allCities.find(c => c.code === flightSearch.from)?.name}
              />
            </div>

            {/* Date */}
            <div className="md:col-span-2">
              <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3 h-3" /> Depart
              </label>
              <input
                type="date"
                value={flightSearch.departDate}
                onChange={e => setFlightSearch({ departDate: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="input-dark text-sm"
              />
            </div>

            {/* Return Date */}
            {tripType === 'round-trip' && (
              <div className="md:col-span-2">
                <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" /> Return
                </label>
                <input
                  type="date"
                  value={flightSearch.returnDate}
                  onChange={e => setFlightSearch({ returnDate: e.target.value })}
                  min={flightSearch.departDate || new Date().toISOString().split('T')[0]}
                  className="input-dark text-sm"
                />
              </div>
            )}

            {/* Travellers */}
            <div className={tripType === 'round-trip' ? 'md:col-span-2' : 'md:col-span-2'}>
              <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Users className="w-3 h-3" /> Travellers
              </label>
              <TravellerSelector
                travellers={travellers}
                setTravellers={setTravellers}
                travelClass={travelClass}
                setTravelClass={setTravelClass}
              />
            </div>
          </div>

          {/* Search Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleFlightSearch}
            className="btn-primary w-full mt-5 py-4 text-base font-bold flex items-center justify-center gap-3 rounded-2xl"
          >
            <Search className="w-5 h-5" />
            Search Flights
          </motion.button>
        </motion.div>
      )}

      {/* Hotel Search */}
      {activeBookingTab === 'hotels' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-3"
        >
          <div className="md:col-span-1">
            <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 block">City</label>
            <HotelCityDropdown
              value={hotelSearch.city}
              onChange={(val) => setHotelSearch({ city: val })}
            />
          </div>
          <div>
            <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 block">Check In</label>
            <input
              type="date"
              value={hotelSearch.checkIn}
              onChange={e => setHotelSearch({ checkIn: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="input-dark text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 block">Check Out</label>
            <input
              type="date"
              value={hotelSearch.checkOut}
              onChange={e => setHotelSearch({ checkOut: e.target.value })}
              min={hotelSearch.checkIn || new Date().toISOString().split('T')[0]}
              className="input-dark text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 block">Rooms & Guests</label>
            <div className="flex gap-2">
              <select
                className="input-dark text-sm"
                value={hotelSearch.rooms}
                onChange={e => setHotelSearch({ rooms: Number(e.target.value) })}
              >
                {[1,2,3,4,5].map(n => <option key={n} value={n} className="bg-[#0a0a1a]">{n} Room{n>1?'s':''}</option>)}
              </select>
            </div>
          </div>
          <div className="md:col-span-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/hotels/search?city=${hotelSearch.city}&checkin=${hotelSearch.checkIn}&checkout=${hotelSearch.checkOut}&rooms=${hotelSearch.rooms}`)}
              className="btn-primary w-full py-4 text-base font-bold flex items-center justify-center gap-3 rounded-2xl"
            >
              <Search className="w-5 h-5" />
              Search Hotels
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Generic search for other tabs */}
      {['trains', 'buses', 'holidays', 'cabs'].includes(activeBookingTab) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          {activeBookingTab !== 'holidays' && (
            <>
              <div>
                <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 block">From</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
                  <input
                    type="text"
                    placeholder="Origin city"
                    value={genericFrom}
                    onChange={e => setGenericFrom(e.target.value)}
                    className="input-dark pl-9 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 block">To</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
                  <input
                    type="text"
                    placeholder="Destination city"
                    value={genericTo}
                    onChange={e => setGenericTo(e.target.value)}
                    className="input-dark pl-9 text-sm"
                  />
                </div>
              </div>
            </>
          )}
          {activeBookingTab === 'holidays' && (
            <>
              <div>
                <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 block">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
                  <input
                    type="text"
                    placeholder="Where do you want to go?"
                    value={genericTo}
                    onChange={e => setGenericTo(e.target.value)}
                    className="input-dark pl-9 text-sm"
                  />
                </div>
              </div>
              <div />
            </>
          )}
          <div>
            <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1.5 block">Date</label>
            <input
              type="date"
              min={new Date().toISOString().split('T')[0]}
              value={genericDate}
              onChange={e => setGenericDate(e.target.value)}
              className="input-dark text-sm"
            />
          </div>
          <div className="md:col-span-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const params = new URLSearchParams()
                if (genericFrom) params.set('from', genericFrom)
                if (genericTo) params.set('to', genericTo)
                if (genericDate) params.set('date', genericDate)
                navigate(`/${activeBookingTab}?${params.toString()}`)
              }}
              className="btn-primary w-full py-4 text-base font-bold flex items-center justify-center gap-3 rounded-2xl capitalize"
            >
              <Search className="w-5 h-5" />
              Search {activeBookingTab}
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
