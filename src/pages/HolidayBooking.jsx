import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { User, CreditCard, CheckCircle, ArrowLeft, Umbrella, MapPin, Calendar } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { holidayPackages } from '../data/mockData.js'
import toast from 'react-hot-toast'

export default function HolidayBooking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const pkg = holidayPackages.find(p => p.id === parseInt(id) || p.id + 100 === parseInt(id)) || holidayPackages[0]

  const handleNext = (e) => {
    e.preventDefault()
    if (step === 1) setStep(2)
    else if (step === 2) {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
        setStep(3)
        toast.success('Holiday Package Booked Successfully!')
      }, 1500)
    }
  }

  return (
    <>
      <SEOHead title={`Book ${pkg.title} - SkyRoute`} noIndex />
      <div className="pt-20 min-h-screen bg-[#0a0a1a] pb-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-4 py-6">
            <button onClick={() => navigate(-1)} className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-all text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-white font-['Outfit']">Package Checkout</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <User className="text-pink-400" /> Traveler Details
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="md:col-span-2">
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Primary Contact Name</label>
                          <input type="text" required className="input-dark" placeholder="Lead Traveler Name" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Email</label>
                          <input type="email" required className="input-dark" placeholder="email@example.com" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Phone</label>
                          <input type="tel" required className="input-dark" placeholder="+91 98765 43210" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Travel Date</label>
                          <input type="date" required className="input-dark" />
                        </div>
                      </div>
                      <div className="pt-4 border-t border-white/10 mt-6 flex justify-end">
                        <button type="submit" className="btn-primary py-3 px-8 text-base bg-gradient-to-r from-pink-600 to-rose-600">Continue to Payment</button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <CreditCard className="text-pink-400" /> Secure Payment
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div>
                        <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Card Number</label>
                        <input type="text" required maxLength="19" className="input-dark tracking-widest" placeholder="XXXX XXXX XXXX XXXX" />
                      </div>
                      <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between">
                        <button type="button" onClick={() => setStep(1)} className="btn-ghost py-3 px-6">Back</button>
                        <button type="submit" disabled={loading} className="btn-primary bg-gradient-to-r from-pink-600 to-rose-600 py-3 px-8 min-w-[200px]">
                          {loading ? 'Processing...' : `Pay ${pkg.price}`}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-dark rounded-3xl p-10 text-center">
                    <CheckCircle className="w-16 h-16 text-pink-400 mx-auto mb-6" />
                    <h2 className="text-3xl font-black text-white font-['Outfit'] mb-2">Vacation Booked!</h2>
                    <p className="text-white/60 mb-8">Booking Reference: <span className="text-white font-mono font-bold">#PKG{Math.floor(Math.random() * 90000) + 10000}</span></p>
                    <button onClick={() => navigate('/')} className="btn-primary bg-gradient-to-r from-pink-600 to-rose-600 py-3 px-8">Back to Home</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <div className="glass-dark rounded-3xl overflow-hidden sticky top-24 border border-white/10">
                <div className="aspect-video relative">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">{pkg.title}</h3>
                </div>
                <div className="p-5 border-b border-white/10">
                  <div className="flex items-center gap-2 text-sm text-white/70 mb-3">
                    <Calendar className="w-4 h-4 text-pink-400" /> {pkg.duration}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pkg.includes.map(inc => <span key={inc} className="text-xs glass px-2 py-1 rounded text-white/80">{inc}</span>)}
                  </div>
                </div>
                <div className="p-5 bg-black/20">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">Total Price</span>
                    <span className="text-2xl font-black text-white">{pkg.price}</span>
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
