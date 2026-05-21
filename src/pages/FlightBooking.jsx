import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plane, User, CreditCard, CheckCircle, ArrowLeft } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'

const mockFlights = [
  { id: 1, airline: 'IndiGo', code: '6E-2341', from: 'DEL', to: 'DXB', dep: '06:30', arr: '09:15', duration: '3h 45m', stops: 'Non-stop', price: 12499, baggage: '15 Kg', rating: 4.5, class: 'Economy' },
  { id: 2, airline: 'Air India', code: 'AI-976', from: 'DEL', to: 'DXB', dep: '10:45', arr: '13:30', duration: '3h 45m', stops: 'Non-stop', price: 14299, baggage: '23 Kg', rating: 4.7, class: 'Economy' },
  { id: 3, airline: 'Emirates', code: 'EK-514', from: 'DEL', to: 'DXB', dep: '14:20', arr: '17:05', duration: '3h 45m', stops: 'Non-stop', price: 18999, baggage: '30 Kg', rating: 4.9, class: 'Economy' },
  { id: 4, airline: 'SpiceJet', code: 'SG-22', from: 'DEL', to: 'DXB', dep: '18:00', arr: '22:30', duration: '4h 30m', stops: '1 Stop', price: 9899, baggage: '15 Kg', rating: 4.2, class: 'Economy' },
  { id: 5, airline: 'Vistara', code: 'UK-202', from: 'DEL', to: 'DXB', dep: '22:15', arr: '02:30+1', duration: '4h 15m', stops: 'Non-stop', price: 16499, baggage: '20 Kg', rating: 4.8, class: 'Economy' },
]

export default function FlightBooking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const flight = mockFlights.find(f => f.id === Number(id)) || mockFlights[0]

  const handleBook = (e) => {
    e.preventDefault()
    setStep(2)
    setTimeout(() => setStep(3), 2000) // fake processing
  }

  return (
    <>
      <SEOHead title="Book Flight - SkyRoute" description="Complete your flight booking" />
      <div className="pt-24 pb-20 min-h-screen bg-[#0a0a1a]">
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Search
          </button>

          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-6">
              {/* Flight Summary */}
              <div className="glass-card p-6">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Plane className="w-5 h-5 text-indigo-400" /> Flight Summary
                </h2>
                <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
                  <div>
                    <p className="text-2xl font-black text-white">{flight.dep}</p>
                    <p className="text-sm text-white/50">{flight.from}</p>
                  </div>
                  <div className="text-center px-4">
                    <p className="text-xs text-white/40 mb-1">{flight.duration}</p>
                    <div className="h-px w-24 bg-indigo-500/50 relative">
                      <Plane className="w-3 h-3 text-indigo-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-white">{flight.arr}</p>
                    <p className="text-sm text-white/50">{flight.to}</p>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">{flight.airline} • {flight.code}</span>
                  <span className="text-white/60">{flight.class}</span>
                </div>
              </div>

              {/* Booking Form */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <User className="w-5 h-5 text-indigo-400" /> Passenger Details
                  </h2>
                  <form onSubmit={handleBook} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-white/60 uppercase tracking-wider mb-2">First Name</label>
                        <input type="text" required className="input-dark w-full" placeholder="John" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-white/60 uppercase tracking-wider mb-2">Last Name</label>
                        <input type="text" required className="input-dark w-full" placeholder="Doe" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-white/60 uppercase tracking-wider mb-2">Email</label>
                      <input type="email" required className="input-dark w-full" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-white/60 uppercase tracking-wider mb-2">Phone</label>
                      <input type="tel" required className="input-dark w-full" placeholder="+91 9876543210" />
                    </div>
                    <button type="submit" className="btn-primary w-full py-3 mt-4 text-sm font-bold flex items-center justify-center gap-2">
                      <CreditCard className="w-4 h-4" /> Proceed to Payment
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 2 && (
                <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin mb-4" />
                  <h3 className="text-xl font-bold text-white">Processing Payment...</h3>
                  <p className="text-white/60 mt-2">Please do not close this window.</p>
                </div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-12 flex flex-col items-center justify-center text-center">
                  <CheckCircle className="w-20 h-20 text-green-400 mb-6" />
                  <h3 className="text-3xl font-black text-white mb-2">Booking Confirmed!</h3>
                  <p className="text-white/60 mb-8">Your flight to {flight.to} has been successfully booked.</p>
                  <button onClick={() => navigate('/dashboard')} className="btn-primary px-8 py-3">View My Trips</button>
                </motion.div>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="md:w-80 flex-shrink-0">
              <div className="glass-card p-6 sticky top-24">
                <h3 className="font-bold text-white mb-4">Fare Summary</h3>
                <div className="space-y-3 text-sm border-b border-white/10 pb-4 mb-4">
                  <div className="flex justify-between">
                    <span className="text-white/60">Base Fare</span>
                    <span className="text-white font-semibold">₹{flight.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Taxes & Fees</span>
                    <span className="text-white font-semibold">₹{(flight.price * 0.18).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-lg font-black text-white">
                  <span>Total</span>
                  <span>₹{(flight.price * 1.18).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
