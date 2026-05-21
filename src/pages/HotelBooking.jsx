import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { User, CreditCard, CheckCircle, ArrowLeft, Star, MapPin, Wifi, Coffee, Dumbbell, Waves, Bed, Shield } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { featuredHotels } from '../data/mockData.js'
import toast from 'react-hot-toast'

export default function HotelBooking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Guest Details, 2: Payment, 3: Confirmation
  const [loading, setLoading] = useState(false)

  // Find hotel or use a fallback (handle both original IDs and +100 duplicate IDs)
  const parsedId = parseInt(id)
  const baseHotel = featuredHotels.find(h => h.id === parsedId || h.id === parsedId - 100) || featuredHotels[0]
  // We can enrich the hotel object with some extra details for the booking view
  const hotel = {
    ...baseHotel,
    images: [baseHotel.image, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', 'https://images.unsplash.com/photo-1522771731515-62024f2b5a51?w=800&q=80']
  }

  const [guestInfo, setGuestInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: ''
  })

  const handleNext = (e) => {
    e.preventDefault()
    if (step === 1) setStep(2)
    else if (step === 2) {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
        setStep(3)
        toast.success('Hotel Booked Successfully!')
      }, 1500)
    }
  }

  return (
    <>
      <SEOHead title={`Book ${hotel.name} - SkyRoute`} noIndex />
      <div className="pt-20 min-h-screen bg-[#0a0a1a] pb-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          
          {/* Back Button & Title */}
          <div className="flex items-center gap-4 py-6">
            <button onClick={() => navigate(-1)} className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-all text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-white font-['Outfit']">Secure Hotel Booking</h1>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${step >= 1 ? 'bg-indigo-500 shadow-[0_0_10px_#6366f1]' : 'bg-white/20'}`} />
                  <span className={`text-xs font-semibold ${step >= 1 ? 'text-white' : 'text-white/40'}`}>Guest Details</span>
                </div>
                <div className="w-8 h-px bg-white/20" />
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-indigo-500 shadow-[0_0_10px_#6366f1]' : 'bg-white/20'}`} />
                  <span className={`text-xs font-semibold ${step >= 2 ? 'text-white' : 'text-white/40'}`}>Payment</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column - Forms */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <User className="text-indigo-400" /> Guest Details
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">First Name</label>
                          <input type="text" required value={guestInfo.firstName} onChange={e => setGuestInfo({...guestInfo, firstName: e.target.value})} className="input-dark" placeholder="John" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Last Name</label>
                          <input type="text" required value={guestInfo.lastName} onChange={e => setGuestInfo({...guestInfo, lastName: e.target.value})} className="input-dark" placeholder="Doe" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Email Address</label>
                          <input type="email" required value={guestInfo.email} onChange={e => setGuestInfo({...guestInfo, email: e.target.value})} className="input-dark" placeholder="john@example.com" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Phone Number</label>
                          <input type="tel" required value={guestInfo.phone} onChange={e => setGuestInfo({...guestInfo, phone: e.target.value})} className="input-dark" placeholder="+91 98765 43210" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Special Requests (Optional)</label>
                          <textarea rows="3" value={guestInfo.specialRequests} onChange={e => setGuestInfo({...guestInfo, specialRequests: e.target.value})} className="input-dark resize-none" placeholder="Early check-in, late check-out, etc." />
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-white/10 mt-6 flex justify-end">
                        <button type="submit" className="btn-primary py-3 px-8 text-base">Proceed to Payment</button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="glass-dark rounded-3xl p-6 md:p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <CreditCard className="text-indigo-400" /> Payment Details
                    </h2>
                    <form onSubmit={handleNext} className="space-y-5">
                      <div>
                        <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2 block">Cardholder Name</label>
                        <input type="text" required className="input-dark" placeholder="JOHN DOE" />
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
                        <button type="submit" disabled={loading} className="btn-primary py-3 px-8 text-base min-w-[200px]">
                          {loading ? <span className="flex justify-center"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /></span> : `Pay ${hotel.price}`}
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
                    <h2 className="text-3xl font-black text-white font-['Outfit'] mb-2">Booking Confirmed!</h2>
                    <p className="text-white/60 mb-8">Your stay at {hotel.name} is confirmed. Booking ID: <span className="text-white font-mono font-bold">#HTL{Math.floor(Math.random() * 90000) + 10000}</span></p>
                    
                    <div className="glass rounded-2xl p-6 text-left mb-8 inline-block w-full max-w-sm">
                      <div className="flex justify-between mb-3 border-b border-white/10 pb-3">
                        <span className="text-white/60 text-sm">Guest</span>
                        <span className="text-white font-semibold">{guestInfo.firstName} {guestInfo.lastName}</span>
                      </div>
                      <div className="flex justify-between mb-3 border-b border-white/10 pb-3">
                        <span className="text-white/60 text-sm">Check-in</span>
                        <span className="text-white font-semibold">Today, 2:00 PM</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-3 mb-3">
                        <span className="text-white/60 text-sm">Check-out</span>
                        <span className="text-white font-semibold">Tomorrow, 11:00 AM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60 text-sm">Amount Paid</span>
                        <span className="text-green-400 font-black">{hotel.price}</span>
                      </div>
                    </div>

                    <div className="flex gap-4 justify-center">
                      <button onClick={() => navigate('/dashboard')} className="btn-ghost py-3 px-6">View Bookings</button>
                      <button onClick={() => navigate('/')} className="btn-primary py-3 px-8">Back to Home</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Column - Summary */}
            <div className="lg:col-span-1">
              <div className="glass-dark rounded-3xl overflow-hidden sticky top-24 border border-white/10">
                <div className="aspect-video relative">
                  <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-bold text-white leading-tight">{hotel.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-bold text-amber-400">{hotel.rating}</span>
                      <span className="text-xs text-white/60">({hotel.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-5 border-b border-white/10">
                  <div className="flex items-center gap-2 text-white/70 text-sm mb-4">
                    <MapPin className="w-4 h-4 text-indigo-400" /> {hotel.city}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="glass rounded-xl p-3 text-center border border-white/5">
                      <p className="text-xs text-white/50 mb-1">Check-in</p>
                      <p className="text-sm font-bold text-white">2:00 PM</p>
                    </div>
                    <div className="glass rounded-xl p-3 text-center border border-white/5">
                      <p className="text-xs text-white/50 mb-1">Check-out</p>
                      <p className="text-sm font-bold text-white">11:00 AM</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-white/70 mb-2">
                    <Bed className="w-4 h-4 text-indigo-400" /> 1 Room, 2 Guests
                  </div>
                  <div className="flex items-center gap-2 text-sm text-green-400">
                    <Shield className="w-4 h-4" /> Free Cancellation until tomorrow
                  </div>
                </div>

                <div className="p-5 bg-black/20">
                  <h4 className="text-sm font-semibold text-white mb-3">Price Summary</h4>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between text-white/70">
                      <span>Room Price (1 night)</span>
                      <span>{hotel.price}</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Taxes & Fees</span>
                      <span>₹450</span>
                    </div>
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span>-₹200</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                    <span className="text-white font-bold">Total Amount</span>
                    <span className="text-2xl font-black text-white">
                      ₹{parseInt(hotel.price.replace(/[^0-9]/g, '')) + 250}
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
