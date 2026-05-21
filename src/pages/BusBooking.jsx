import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { User, CreditCard, CheckCircle, ArrowLeft, Bus, Clock, ShieldCheck } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { popularBuses } from '../data/mockData.js'
import toast from 'react-hot-toast'

export default function BusBooking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const bus = popularBuses.find(b => b.id === parseInt(id)) || popularBuses[0]

  const [passengerInfo, setPassengerInfo] = useState({ name: '', age: '', gender: 'Male' })

  const handleNext = (e) => {
    e.preventDefault()
    if (step === 1) setStep(2)
    else if (step === 2) {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
        setStep(3)
        toast.success('Bus Ticket Booked Successfully!')
      }, 1500)
    }
  }

  return (
    <>
      <SEOHead title={`Book ${bus.operator} - SkyRoute`} noIndex />
      <div className="pt-20 min-h-screen bg-[#0a0a1a] pb-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-4 py-6">
            <button onClick={() => navigate(-1)} className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-all text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-white font-['Outfit']">Bus Checkout</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <User className="text-green-400" /> Passenger Details
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="md:col-span-2">
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Full Name</label>
                          <input type="text" required value={passengerInfo.name} onChange={e => setPassengerInfo({...passengerInfo, name: e.target.value})} className="input-dark" placeholder="Passenger Name" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Age</label>
                          <input type="number" required value={passengerInfo.age} onChange={e => setPassengerInfo({...passengerInfo, age: e.target.value})} className="input-dark" placeholder="Age" min="1" max="120" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Gender</label>
                          <select value={passengerInfo.gender} onChange={e => setPassengerInfo({...passengerInfo, gender: e.target.value})} className="input-dark">
                            <option className="bg-[#0a0a1a]">Male</option>
                            <option className="bg-[#0a0a1a]">Female</option>
                          </select>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-white/10 mt-6 flex justify-end">
                        <button type="submit" className="btn-primary py-3 px-8 text-base bg-gradient-to-r from-green-600 to-teal-600">Continue to Payment</button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <CreditCard className="text-green-400" /> Secure Payment
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div>
                        <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Card Number</label>
                        <input type="text" required maxLength="19" className="input-dark tracking-widest" placeholder="XXXX XXXX XXXX XXXX" />
                      </div>
                      <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between">
                        <button type="button" onClick={() => setStep(1)} className="btn-ghost py-3 px-6">Back</button>
                        <button type="submit" disabled={loading} className="btn-primary bg-gradient-to-r from-green-600 to-teal-600 py-3 px-8 min-w-[200px]">
                          {loading ? 'Processing...' : `Pay ${bus.price}`}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-dark rounded-3xl p-10 text-center">
                    <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
                    <h2 className="text-3xl font-black text-white font-['Outfit'] mb-2">Ticket Confirmed!</h2>
                    <p className="text-white/60 mb-8">PNR: <span className="text-white font-mono font-bold">{Math.floor(Math.random() * 9000000) + 1000000}</span></p>
                    <button onClick={() => navigate('/')} className="btn-primary bg-gradient-to-r from-green-600 to-teal-600 py-3 px-8">Back to Home</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <div className="glass-dark rounded-3xl overflow-hidden sticky top-24 border border-white/10">
                <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 p-5">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-1">
                    <Bus className="w-5 h-5 text-green-400" /> {bus.operator}
                  </h3>
                  <div className="text-xs text-white/60 font-mono">{bus.type}</div>
                </div>
                <div className="p-5 border-b border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-left">
                      <p className="text-xl font-black text-white">{bus.departureTime}</p>
                      <p className="text-xs text-white/60">{bus.from}</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <Clock className="w-4 h-4 text-green-400 mb-1" />
                      <div className="text-[10px] text-white/60">{bus.duration}</div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-white">{bus.arrivalTime}</p>
                      <p className="text-xs text-white/60">{bus.to}</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 bg-black/20">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">Total Fare</span>
                    <span className="text-2xl font-black text-white">{bus.price}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
