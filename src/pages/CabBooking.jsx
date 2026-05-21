import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { User, CreditCard, CheckCircle, ArrowLeft, Car, Users } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { popularCabs } from '../data/mockData.js'
import toast from 'react-hot-toast'

export default function CabBooking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const cab = popularCabs.find(c => c.id === parseInt(id)) || popularCabs[0]

  const [rideDetails, setRideDetails] = useState({ name: '', phone: '', pickupTime: '' })

  const handleNext = (e) => {
    e.preventDefault()
    if (step === 1) setStep(2)
    else if (step === 2) {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
        setStep(3)
        toast.success('Cab Booked Successfully!')
      }, 1500)
    }
  }

  return (
    <>
      <SEOHead title={`Book ${cab.type} Cab - SkyRoute`} noIndex />
      <div className="pt-20 min-h-screen bg-[#0a0a1a] pb-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-4 py-6">
            <button onClick={() => navigate(-1)} className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-all text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-white font-['Outfit']">Cab Checkout</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <Car className="text-yellow-400" /> Ride Details
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="md:col-span-2">
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Full Name</label>
                          <input type="text" required value={rideDetails.name} onChange={e => setRideDetails({...rideDetails, name: e.target.value})} className="input-dark" placeholder="Rider Name" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Phone Number</label>
                          <input type="tel" required value={rideDetails.phone} onChange={e => setRideDetails({...rideDetails, phone: e.target.value})} className="input-dark" placeholder="+91 98765 43210" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Pickup Time</label>
                          <input type="time" required value={rideDetails.pickupTime} onChange={e => setRideDetails({...rideDetails, pickupTime: e.target.value})} className="input-dark" />
                        </div>
                      </div>
                      <div className="pt-4 border-t border-white/10 mt-6 flex justify-end">
                        <button type="submit" className="btn-primary py-3 px-8 text-base bg-gradient-to-r from-yellow-600 to-orange-600">Continue to Payment</button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <CreditCard className="text-yellow-400" /> Secure Payment
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div>
                        <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Card Number</label>
                        <input type="text" required maxLength="19" className="input-dark tracking-widest" placeholder="XXXX XXXX XXXX XXXX" />
                      </div>
                      <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between">
                        <button type="button" onClick={() => setStep(1)} className="btn-ghost py-3 px-6">Back</button>
                        <button type="submit" disabled={loading} className="btn-primary bg-gradient-to-r from-yellow-600 to-orange-600 py-3 px-8 min-w-[200px]">
                          {loading ? 'Processing...' : `Pay ${cab.price}`}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-dark rounded-3xl p-10 text-center">
                    <CheckCircle className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
                    <h2 className="text-3xl font-black text-white font-['Outfit'] mb-2">Ride Confirmed!</h2>
                    <p className="text-white/60 mb-8">Driver details will be shared 1 hour before pickup.</p>
                    <button onClick={() => navigate('/')} className="btn-primary bg-gradient-to-r from-yellow-600 to-orange-600 py-3 px-8">Back to Home</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <div className="glass-dark rounded-3xl overflow-hidden sticky top-24 border border-white/10">
                <div className="aspect-video relative">
                  <img src={cab.image} alt={cab.type} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 border-b border-white/10">
                  <h3 className="text-xl font-bold text-white mb-2">{cab.type}</h3>
                  <p className="text-sm text-white/60 mb-4">{cab.models}</p>
                  <div className="flex items-center gap-4 text-sm text-white/80">
                    <span className="flex items-center gap-1"><Users className="w-4 h-4 text-yellow-400" /> {cab.seats} Seats</span>
                    <span>AC Included</span>
                  </div>
                </div>
                <div className="p-5 bg-black/20">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">Total Fare</span>
                    <span className="text-2xl font-black text-white">{cab.price}</span>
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
