import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { User, CreditCard, CheckCircle, ArrowLeft, Train, Clock, ShieldCheck, MapPin } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { popularTrains } from '../data/mockData.js'
import toast from 'react-hot-toast'

export default function TrainBooking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Passenger Details, 2: Payment, 3: Confirmation
  const [loading, setLoading] = useState(false)

  const train = popularTrains.find(t => t.id === parseInt(id)) || popularTrains[0]

  const [passengerInfo, setPassengerInfo] = useState({
    name: '',
    age: '',
    gender: 'Male',
    berthPref: 'No Preference'
  })

  const handleNext = (e) => {
    e.preventDefault()
    if (step === 1) setStep(2)
    else if (step === 2) {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
        setStep(3)
        toast.success('Train Ticket Booked Successfully!')
      }, 1500)
    }
  }

  return (
    <>
      <SEOHead title={`Book ${train.name} - SkyRoute`} noIndex />
      <div className="pt-20 min-h-screen bg-[#0a0a1a] pb-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          
          <div className="flex items-center gap-4 py-6">
            <button onClick={() => navigate(-1)} className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-all text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-white font-['Outfit']">Train Checkout</h1>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${step >= 1 ? 'bg-cyan-500 shadow-[0_0_10px_#06b6d4]' : 'bg-white/20'}`} />
                  <span className={`text-xs font-semibold ${step >= 1 ? 'text-white' : 'text-white/40'}`}>Passenger Details</span>
                </div>
                <div className="w-8 h-px bg-white/20" />
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-cyan-500 shadow-[0_0_10px_#06b6d4]' : 'bg-white/20'}`} />
                  <span className={`text-xs font-semibold ${step >= 2 ? 'text-white' : 'text-white/40'}`}>Payment</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <User className="text-cyan-400" /> Passenger Details
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="md:col-span-2">
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">IRCTC User ID</label>
                          <input type="text" required className="input-dark" placeholder="Enter your IRCTC ID" />
                          <p className="text-[10px] text-cyan-300 mt-1">Password will be required on the IRCTC portal after payment.</p>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Full Name</label>
                          <input type="text" required value={passengerInfo.name} onChange={e => setPassengerInfo({...passengerInfo, name: e.target.value})} className="input-dark" placeholder="Passenger Name" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Age</label>
                            <input type="number" required value={passengerInfo.age} onChange={e => setPassengerInfo({...passengerInfo, age: e.target.value})} className="input-dark" placeholder="Age" min="1" max="120" />
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Gender</label>
                            <select value={passengerInfo.gender} onChange={e => setPassengerInfo({...passengerInfo, gender: e.target.value})} className="input-dark">
                              <option className="bg-[#0a0a1a]">Male</option>
                              <option className="bg-[#0a0a1a]">Female</option>
                              <option className="bg-[#0a0a1a]">Other</option>
                            </select>
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Berth Preference</label>
                          <select value={passengerInfo.berthPref} onChange={e => setPassengerInfo({...passengerInfo, berthPref: e.target.value})} className="input-dark">
                            <option className="bg-[#0a0a1a]">No Preference</option>
                            <option className="bg-[#0a0a1a]">Lower</option>
                            <option className="bg-[#0a0a1a]">Middle</option>
                            <option className="bg-[#0a0a1a]">Upper</option>
                            <option className="bg-[#0a0a1a]">Side Lower</option>
                            <option className="bg-[#0a0a1a]">Side Upper</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-white/10 mt-6 flex justify-end">
                        <button type="submit" className="btn-primary py-3 px-8 text-base bg-gradient-to-r from-cyan-600 to-blue-600">Continue to Payment</button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <CreditCard className="text-cyan-400" /> Secure Payment
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div>
                        <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Cardholder Name</label>
                        <input type="text" required className="input-dark" placeholder="Name on Card" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Card Number</label>
                        <input type="text" required maxLength="19" className="input-dark tracking-widest" placeholder="XXXX XXXX XXXX XXXX" />
                      </div>
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Expiry Date</label>
                          <input type="text" required maxLength="5" className="input-dark" placeholder="MM/YY" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">CVV</label>
                          <input type="password" required maxLength="3" className="input-dark" placeholder="•••" />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between">
                        <button type="button" onClick={() => setStep(1)} className="btn-ghost py-3 px-6">Back</button>
                        <button type="submit" disabled={loading} className="btn-primary bg-gradient-to-r from-cyan-600 to-blue-600 py-3 px-8 text-base min-w-[200px]">
                          {loading ? <span className="flex justify-center"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /></span> : `Pay ${train.price}`}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-dark rounded-3xl p-10 text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }} className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-12 h-12 text-green-400" />
                    </motion.div>
                    <h2 className="text-3xl font-black text-white font-['Outfit'] mb-2">Ticket Confirmed!</h2>
                    <p className="text-white/60 mb-8">Your ticket on {train.name} is confirmed. PNR: <span className="text-white font-mono font-bold">{Math.floor(Math.random() * 9000000000) + 1000000000}</span></p>
                    
                    <div className="glass rounded-2xl p-6 text-left mb-8 inline-block w-full max-w-sm">
                      <div className="flex justify-between mb-3 border-b border-white/10 pb-3">
                        <span className="text-white/60 text-sm">Passenger</span>
                        <span className="text-white font-semibold">{passengerInfo.name || 'John Doe'} ({passengerInfo.age}Y)</span>
                      </div>
                      <div className="flex justify-between mb-3 border-b border-white/10 pb-3">
                        <span className="text-white/60 text-sm">Berth</span>
                        <span className="text-white font-semibold">B4, 42 (Lower)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60 text-sm">Amount Paid</span>
                        <span className="text-green-400 font-black">{train.price}</span>
                      </div>
                    </div>

                    <div className="flex gap-4 justify-center">
                      <button onClick={() => navigate('/dashboard')} className="btn-ghost py-3 px-6">View Tickets</button>
                      <button onClick={() => navigate('/')} className="btn-primary bg-gradient-to-r from-cyan-600 to-blue-600 py-3 px-8">Back to Home</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <div className="glass-dark rounded-3xl overflow-hidden sticky top-24 border border-white/10">
                <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 p-5">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-1">
                    <Train className="w-5 h-5 text-cyan-400" />
                    {train.name}
                  </h3>
                  <div className="text-xs text-white/60 font-mono">Train No: {train.number} | {train.type}</div>
                </div>
                
                <div className="p-5 border-b border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-left">
                      <p className="text-xl font-black text-white">{train.departureTime}</p>
                      <p className="text-xs text-white/60 max-w-[80px] truncate">{train.from}</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <Clock className="w-4 h-4 text-cyan-400 mb-1" />
                      <div className="w-full h-px bg-white/20 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#12122a] px-2 text-[10px] text-white/60 whitespace-nowrap">
                          {train.duration}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-white">{train.arrivalTime}</p>
                      <p className="text-xs text-white/60 max-w-[80px] truncate">{train.to}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-green-400 mt-6">
                    <ShieldCheck className="w-4 h-4" /> Free Cancellation applied
                  </div>
                </div>

                <div className="p-5 bg-black/20">
                  <h4 className="text-sm font-semibold text-white mb-3">Fare Breakdown</h4>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between text-white/70">
                      <span>Base Fare</span>
                      <span>{train.price}</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>IRCTC Convenience Fee</span>
                      <span>₹0</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                    <span className="text-white font-bold">Total Amount</span>
                    <span className="text-2xl font-black text-white">
                      {train.price}
                    </span>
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
