import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Star, Shield, Zap } from 'lucide-react'
import BookingWidget from './BookingWidget.jsx'
import { fadeUp, staggerContainer, staggerItem } from '../animations/variants.js'

const heroSlides = [
  {
    title: 'Explore the World',
    subtitle: 'with Confidence',
    highlight: 'Best Price Guarantee',
    bg: 'from-indigo-900/40 via-purple-900/30 to-blue-900/40',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80',
  },
  {
    title: 'Dream Destinations',
    subtitle: 'Await You',
    highlight: 'Exclusive Holiday Deals',
    bg: 'from-cyan-900/40 via-teal-900/30 to-indigo-900/40',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80',
  },
  {
    title: 'Luxury Travel',
    subtitle: 'Redefined',
    highlight: 'Premium Hotels & Resorts',
    bg: 'from-amber-900/30 via-orange-900/20 to-purple-900/40',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80',
  },
]

const trustBadges = [
  { icon: Zap, text: 'Instant Booking', color: 'text-yellow-400' },
  { icon: Shield, text: 'Secure Payment', color: 'text-green-400' },
  { icon: Star, text: '4.8/5 Rating', color: 'text-amber-400' },
  { icon: Sparkles, text: 'Best Price', color: 'text-indigo-400' },
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const slide = heroSlides[current]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt="Travel destination"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className={`absolute inset-0 bg-gradient-to-b ${slide.bg} backdrop-blur-[1px]`} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a]/60 via-[#0a0a1a]/40 to-[#0a0a1a]" />
        </motion.div>
      </AnimatePresence>

      {/* Animated Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-6 pt-32 pb-20">
        <div className="text-center mb-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 border border-indigo-500/30"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-semibold text-indigo-300">{slide.highlight}</span>
          </motion.div>

          {/* Heading */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-3 font-['Outfit'] leading-tight">
                {slide.title}
                <br />
                <span className="gradient-text">{slide.subtitle}</span>
              </h1>
            </motion.div>
          </AnimatePresence>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-white/70 max-w-2xl mx-auto mb-8"
          >
            Flights, Hotels & Holidays at the Best Prices. Book in minutes, travel with confidence.
          </motion.p>

          {/* Trust Badges */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            {trustBadges.map(({ icon: Icon, text, color }) => (
              <motion.div
                key={text}
                variants={staggerItem}
                className="flex items-center gap-2 glass rounded-full px-4 py-2"
              >
                <Icon className={`w-4 h-4 ${color}`} />
                <span className="text-sm font-medium text-white/80">{text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Booking Widget */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <BookingWidget />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 max-w-3xl mx-auto"
        >
          {[
            { label: 'Happy Travellers', value: '5Cr+' },
            { label: 'Routes Covered', value: '50K+' },
            { label: 'Partner Hotels', value: '5L+' },
            { label: 'Airlines', value: '400+' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black gradient-text font-['Outfit']">{value}</div>
              <div className="text-sm text-white/50 mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 rounded-full ${
              i === current ? 'w-8 h-2 bg-indigo-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
