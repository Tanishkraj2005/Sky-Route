import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Star, Heart, MapPin, Clock, ArrowRight, ChevronDown, ChevronUp, Zap, Shield, Award } from 'lucide-react'
import HeroSection from '../components/HeroSection.jsx'
import SEOHead from '../seo/SEOHead.jsx'
import {
  trendingDestinations, popularRoutes, featuredHotels,
  holidayPackages, testimonials, blogPosts, faqs, currentOffers
} from '../data/mockData.js'
import { useWishlistStore } from '../store/index.js'
import { scrollReveal, staggerContainer, staggerItem } from '../animations/variants.js'
import toast from 'react-hot-toast'

const homepageSchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "SkyRoute",
    "url": "https://skyroute.in",
    "description": "India's premium travel booking platform for flights, hotels, holiday packages, trains, buses and cabs.",
    "dateModified": "2026-05-01",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://skyroute.in/flights/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "SkyRoute",
    "url": "https://skyroute.in",
    "logo": "https://skyroute.in/favicon.svg",
    "image": "https://skyroute.in/og-image.jpg",
    "description": "India's most trusted online travel booking platform — flights, hotels, trains, buses, cabs & holiday packages.",
    "priceRange": "₹₹",
    "areaServed": "IN",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "2000000",
      "bestRating": "5"
    }
  }
]

function SectionHeader({ badge, title, subtitle, linkText, linkTo }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
      <div>
        {badge && <span className="tag mb-3 inline-block">{badge}</span>}
        <h2 className="text-3xl sm:text-4xl font-black text-white font-['Outfit']">{title}</h2>
        {subtitle && <p className="text-white/60 mt-2">{subtitle}</p>}
      </div>
      {linkText && linkTo && (
        <Link to={linkTo} className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold text-sm transition-colors whitespace-nowrap group">
          {linkText} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  )
}

function DestinationCard({ dest }) {
  const { addItem, removeItem, isWishlisted } = useWishlistStore()
  const wishlisted = isWishlisted(dest.id)

  const toggleWishlist = (e) => {
    e.preventDefault()
    if (wishlisted) { removeItem(dest.id); toast.success('Removed from wishlist') }
    else { addItem({ ...dest, type: 'destination' }); toast.success('Added to wishlist ❤️') }
  }

  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="group relative overflow-hidden rounded-2xl">
      <Link to={`/destinations/${dest.city.toLowerCase()}`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <img src={dest.image} alt={`${dest.city} ${dest.country}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute top-3 left-3"><span className="badge-hot">{dest.tag}</span></div>
          <button onClick={toggleWishlist} className="absolute top-3 right-3 w-8 h-8 glass rounded-lg flex items-center justify-center transition-all hover:scale-110">
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-red-500 text-red-500' : 'text-white'}`} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-1 mb-1">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-xs text-amber-400 font-semibold">{dest.rating}</span>
            </div>
            <h3 className="text-xl font-bold text-white">{dest.city}</h3>
            <p className="text-white/70 text-sm">{dest.country}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-white/60">{dest.description}</span>
              <span className="text-sm font-bold text-indigo-300">from {dest.price}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function HotelCard({ hotel }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="glass-card overflow-hidden group">
      <div className="relative aspect-video overflow-hidden rounded-t-2xl">
        <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute top-3 left-3"><span className="badge-deal">{hotel.discount}</span></div>
        <div className="absolute top-3 right-3 glass rounded-lg px-2 py-1 text-xs font-semibold text-amber-300">{hotel.category}</div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-base font-bold text-white leading-tight">{hotel.name}</h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-bold text-amber-400">{hotel.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-white/50 text-xs mb-3">
          <MapPin className="w-3 h-3" />{hotel.city}
          <span className="ml-1 text-white/30">• {hotel.reviews.toLocaleString()} reviews</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {hotel.amenities.map(a => <span key={a} className="text-xs glass px-2 py-0.5 rounded-lg text-white/60">{a}</span>)}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-black text-white">{hotel.price}</span>
            <span className="text-xs text-white/50 ml-1">/night</span>
          </div>
          <Link to={`/hotels/book/${hotel.id}`}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary text-sm py-2 px-4">
              Book Now
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

function PackageCard({ pkg }) {
  const savings = parseInt(pkg.originalPrice.replace(/[₹,]/g, '')) - parseInt(pkg.price.replace(/[₹,]/g, ''))
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="glass-card overflow-hidden group">
      <div className="relative aspect-video overflow-hidden rounded-t-2xl">
        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute top-3 left-3"><span className="badge-hot">{pkg.tag}</span></div>
        <div className="absolute bottom-3 right-3 glass rounded-xl px-3 py-1.5">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-indigo-400" />
            <span className="text-xs font-semibold text-white">{pkg.duration}</span>
          </div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold text-white mb-2">{pkg.title}</h3>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {pkg.includes.map(inc => <span key={inc} className="text-xs glass px-2 py-0.5 rounded-lg text-indigo-300">✓ {inc}</span>)}
        </div>
        <div className="flex items-center gap-2 mb-1">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-sm font-semibold text-amber-400">{pkg.rating}</span>
          <span className="text-xs text-white/40">({pkg.reviews.toLocaleString()} reviews)</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-xl font-black text-white">{pkg.price}</span>
            <span className="text-xs text-white/40 line-through ml-2">{pkg.originalPrice}</span>
            <div className="text-xs text-green-400 font-semibold">Save ₹{savings.toLocaleString()}</div>
          </div>
          <Link to={`/holidays/${pkg.id}`}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-secondary text-sm py-2 px-4">
              Explore
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <motion.div key={i} layout className="glass-card overflow-hidden">
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left gap-4">
            <span className="text-sm font-semibold text-white">{faq.q}</span>
            <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
              <ChevronDown className="w-5 h-5 text-indigo-400" />
            </motion.div>
          </button>
          {open === i && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-5 pb-5">
              <p className="text-sm text-white/60 leading-relaxed">{faq.a}</p>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <>
      <SEOHead
        title="Flights, Hotels & Holidays at the Best Prices in India"
        description="Book cheap flights, hotels, holiday packages online at SkyRoute. Compare 400+ airlines, 5 lakh+ hotels. Best price guarantee. Book now!"
        keywords="flights booking, cheap flights India, hotel booking online, holiday packages, travel booking india, cheap air tickets, hotel deals"
        canonicalUrl="https://skyroute.in"
        structuredData={homepageSchema}
        breadcrumbs={[]}
      />

      <HeroSection />

      {/* Offers Bar */}
      <section className="py-4 bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-cyan-900/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-8 overflow-x-auto scrollbar-none">
            {currentOffers.map(offer => (
              <div key={offer.id} className="flex items-center gap-3 flex-shrink-0 py-2">
                <span className="badge-deal">{offer.category}</span>
                <span className="text-sm font-bold text-white">{offer.title}</span>
                <span className="text-xs text-white/50">{offer.description}</span>
                <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded text-indigo-300">{offer.code}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-gradient">
        {/* Trending Destinations */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal}>
              <SectionHeader badge="🔥 Trending Now" title="Top Destinations" subtitle="Handpicked destinations loved by millions of travellers" linkText="View all destinations" linkTo="/destinations" />
            </motion.div>
            <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {trendingDestinations.map(dest => (
                <motion.div key={dest.id} variants={staggerItem}><DestinationCard dest={dest} /></motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Popular Routes */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal}>
              <SectionHeader badge="✈️ Best Deals" title="Popular Flight Routes" subtitle="Lowest fares on the most booked routes" linkText="View all flights" linkTo="/flights" />
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {popularRoutes.map((route, i) => (
                <motion.div key={i} {...scrollReveal} transition={{ delay: i * 0.05 }}>
                  <Link to={`/flights/${route.fromCode.toLowerCase()}-to-${route.toCode.toLowerCase()}`}>
                    <div className="glass-card p-5 hover:border-indigo-500/40 transition-all group card-hover">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-black text-white">{route.fromCode}</div>
                          <div className="text-xs text-white/50">{route.from}</div>
                        </div>
                        <div className="flex flex-col items-center gap-1 flex-1 mx-4">
                          <div className="text-xs text-white/40">{route.duration}</div>
                          <div className="flex items-center gap-1 w-full">
                            <div className="h-px flex-1 bg-white/20" />
                            <div className="w-2 h-2 rounded-full bg-indigo-400" />
                            <div className="h-px flex-1 bg-indigo-400" />
                            <div className="w-0 h-0 border-l-4 border-l-indigo-400 border-y-2 border-y-transparent" />
                          </div>
                          <div className="text-xs text-white/40">{route.airline}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-black text-white">{route.toCode}</div>
                          <div className="text-xs text-white/50">{route.to}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/40">Starting from</span>
                        <span className="text-lg font-black text-indigo-300 group-hover:text-indigo-200 transition-colors">{route.price}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Hotels */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal}>
              <SectionHeader badge="🏨 Hot Deals" title="Featured Hotels" subtitle="Handpicked luxury stays at unbeatable prices" linkText="Browse all hotels" linkTo="/hotels" />
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredHotels.map(hotel => (
                <motion.div key={hotel.id} {...scrollReveal}><HotelCard hotel={hotel} /></motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Holiday Packages */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal}>
              <SectionHeader badge="🌴 Best Sellers" title="Holiday Packages" subtitle="All-inclusive packages for every budget and dream" linkText="View all packages" linkTo="/holidays" />
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {holidayPackages.map(pkg => (
                <motion.div key={pkg.id} {...scrollReveal}><PackageCard pkg={pkg} /></motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why SkyRoute */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black text-white font-['Outfit'] mb-3">Why 5 Crore+ Travellers Choose SkyRoute</h2>
              <p className="text-white/60">India's most trusted travel platform</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '💰', title: 'Best Price Guarantee', desc: 'Find a cheaper price? We will match it and refund the difference.', color: 'from-green-500/20 to-emerald-500/20' },
                { icon: '⚡', title: 'Instant Confirmation', desc: 'Get your e-ticket in seconds. No waiting, no hassle — just travel.', color: 'from-yellow-500/20 to-amber-500/20' },
                { icon: '🛡️', title: '100% Secure Booking', desc: '256-bit SSL encryption. Your data and payments are always safe.', color: 'from-blue-500/20 to-indigo-500/20' },
                { icon: '🎯', title: 'Zero Convenience Fee', desc: 'No hidden charges. The price you see is the price you pay.', color: 'from-purple-500/20 to-pink-500/20' },
                { icon: '📞', title: '24/7 Expert Support', desc: 'Round-the-clock travel experts available via chat, call, or email.', color: 'from-cyan-500/20 to-teal-500/20' },
                { icon: '🎁', title: 'SkyRoute Rewards', desc: 'Earn SkyCoins on every booking and redeem for exclusive discounts.', color: 'from-red-500/20 to-orange-500/20' },
              ].map(({ icon, title, desc, color }) => (
                <motion.div key={title} {...scrollReveal} className={`glass-card p-6 bg-gradient-to-br ${color} hover:scale-[1.02] transition-transform`}>
                  <div className="text-4xl mb-4">{icon}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black text-white font-['Outfit'] mb-3">What Our Travellers Say</h2>
              <div className="flex items-center justify-center gap-2">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                <span className="text-white/60 ml-2">4.8/5 from 2M+ reviews</span>
              </div>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map(t => (
                <motion.div key={t.id} {...scrollReveal} className="glass-card p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[1,2,3,4,5].map(i => <Star key={i} className={`w-3.5 h-3.5 ${i <= t.rating ? 'fill-amber-400 text-amber-400' : 'text-white/20'}`} />)}
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed mb-4 italic">"{t.review}"</p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full bg-indigo-500/20" />
                    <div>
                      <p className="text-sm font-bold text-white">{t.name}</p>
                      <p className="text-xs text-white/40">{t.trip}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Preview */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal}>
              <SectionHeader badge="📖 Travel Insights" title="From Our Travel Blog" subtitle="Expert tips, guides, and inspiration for your next adventure" linkText="Read all articles" linkTo="/blog" />
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {blogPosts.map(post => (
                <motion.div key={post.id} {...scrollReveal} className="glass-card overflow-hidden group card-hover">
                  <Link to={`/blog/${post.slug}`}>
                    <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                      <div className="absolute top-3 left-3"><span className="tag">{post.category}</span></div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors leading-snug">{post.title}</h3>
                      <p className="text-sm text-white/50 line-clamp-2 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-white/40">
                        <span>{post.author}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* App Download CTA */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal} className="glass-card p-8 sm:p-12 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 text-center">
              <div className="text-5xl mb-4">📱</div>
              <h2 className="text-3xl sm:text-4xl font-black text-white font-['Outfit'] mb-3">Download the SkyRoute App</h2>
              <p className="text-white/60 mb-8 max-w-lg mx-auto">Get exclusive app-only deals, real-time flight tracking, and manage all your bookings on the go.</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#" className="flex items-center gap-3 glass px-6 py-3.5 rounded-2xl hover:bg-white/10 transition-all border border-white/20">
                  <span className="text-2xl">🍎</span>
                  <div className="text-left">
                    <div className="text-xs text-white/60">Download on the</div>
                    <div className="text-sm font-bold text-white">App Store</div>
                  </div>
                </motion.a>
                <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#" className="flex items-center gap-3 glass px-6 py-3.5 rounded-2xl hover:bg-white/10 transition-all border border-white/20">
                  <span className="text-2xl">🤖</span>
                  <div className="text-left">
                    <div className="text-xs text-white/60">Get it on</div>
                    <div className="text-sm font-bold text-white">Google Play</div>
                  </div>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 lg:px-6">
            <motion.div {...scrollReveal} className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-black text-white font-['Outfit'] mb-3">Frequently Asked Questions</h2>
              <p className="text-white/60">Everything you need to know about booking with SkyRoute</p>
            </motion.div>
            <motion.div {...scrollReveal}><FAQ /></motion.div>
          </div>
        </section>
      </div>
    </>
  )
}
