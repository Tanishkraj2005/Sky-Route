import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, Plane, Hotel, Star, ArrowRight } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { trendingDestinations, featuredHotels, popularRoutes } from '../data/mockData.js'

const seoContent = {
  'flight-route': {
    title: (p) => `Cheap Flights ${p.route?.replace('-to-', ' to ')?.toUpperCase() || ''} - Book Now`,
    description: (p) => `Book cheap flights for ${p.route?.replace('-to-', ' to ') || 'this route'}. Compare airlines, best fares & instant booking on SkyRoute.`,
    hero: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80',
    emoji: '✈️',
  },
  'hotel-city': {
    title: (p) => `Best Hotels in ${p.city || 'India'} - Top Rated Stays`,
    description: (p) => `Find & book the best hotels in ${p.city || 'India'}. Compare prices, read reviews & get the lowest rates on SkyRoute.`,
    hero: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80',
    emoji: '🏨',
  },
  'cheap-flights': {
    title: () => 'Cheap Flights from India - Lowest Airfares',
    description: () => 'Find the cheapest flights from India to domestic & international destinations. Best flight deals & instant booking on SkyRoute.',
    hero: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80',
    emoji: '💰',
  },
  'honeymoon': {
    title: (p) => `Honeymoon Packages ${p.destination ? 'to ' + p.destination : ''} - Romantic Getaways`,
    description: (p) => `Plan your dream honeymoon to ${p.destination || 'top destinations'}. Exclusive romantic packages with flights, hotel & activities included.`,
    hero: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600&q=80',
    emoji: '💑',
  },
  'weekend-trips': {
    title: (p) => `Weekend Trips from ${p.city ? p.city.charAt(0).toUpperCase() + p.city.slice(1) : 'India'} - Short Getaways`,
    description: (p) => `Discover the best weekend trips from ${p.city || 'your city'}. Short getaways, hill stations, beaches & more.`,
    hero: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80',
    emoji: '🌄',
  },
  'holiday-package': {
    title: (p) => `Holiday Package - Best Tour Deals`,
    description: () => 'Book all-inclusive holiday packages at the best price. Flights, hotels, meals & sightseeing included.',
    hero: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80',
    emoji: '🌴',
  },
}

const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(f => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a }
  }))
})

export default function SEOLanding() {
  const params = useParams()
  // Determine type from URL
  let type = 'flight-route'
  const path = window.location.pathname
  if (path.includes('hotels-in-') || path.includes('best-hotels') || path.includes('/hotels/')) type = 'hotel-city'
  if (path.includes('cheap-flights')) type = 'cheap-flights'
  if (path.includes('honeymoon')) type = 'honeymoon'
  if (path.includes('weekend-trips')) type = 'weekend-trips'
  if (path.includes('/holidays/')) type = 'holiday-package'

  const cfg = seoContent[type] || seoContent['flight-route']
  const title = cfg.title(params)
  const description = cfg.description(params)

  const pageFaqs = [
    { q: `How do I book on SkyRoute?`, a: 'Simply search for your desired travel option, select the best result, and complete the secure booking in minutes.' },
    { q: 'Is payment secure on SkyRoute?', a: 'Yes, we use 256-bit SSL encryption and are PCI-DSS compliant. All transactions are 100% secure.' },
    { q: 'Can I cancel my booking?', a: 'Yes, most bookings can be cancelled from your dashboard. Refund policies depend on the airline or hotel.' },
  ]

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        canonicalUrl={`https://skyroute.in${path}`}
        structuredData={faqSchema(pageFaqs)}
        breadcrumbs={type.includes('hotel') ? [{ name: 'Hotels', url: '/hotels' }] : type.includes('cheap') ? [{ name: 'Cheap Flights', url: '/cheap-flights-india' }] : type.includes('honeymoon') ? [{ name: 'Holiday Packages', url: '/holidays' }] : [{ name: 'Flights', url: '/flights' }]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        {/* Hero */}
        <div className="relative py-24 px-4 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-25">
            <img src={cfg.hero} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a]/60 to-[#0a0a1a]" />
          <div className="relative max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="text-6xl mb-4">{cfg.emoji}</div>
              <h1 className="text-3xl sm:text-5xl font-black text-white font-['Outfit'] mb-4 capitalize">{title.replace(' | SkyRoute', '')}</h1>
              <p className="text-white/60 text-lg mb-8">{description}</p>
              <Link to={type.includes('hotel') ? '/hotels' : '/flights'} className="btn-primary px-10 py-4 rounded-2xl inline-flex items-center gap-2 text-base font-bold">
                Search Now <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 pb-16">
          {/* Related Destinations */}
          <section className="mb-16">
            <h2 className="text-2xl font-black text-white font-['Outfit'] mb-6">Popular Options</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {trendingDestinations.slice(0, 8).map(dest => (
                <motion.div key={dest.id} whileHover={{ y: -6 }} className="glass-card overflow-hidden group">
                  <Link to={`/destinations/${dest.city.toLowerCase()}`}>
                    <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                      <img src={dest.image} alt={dest.city} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <p className="text-sm font-bold text-white">{dest.city}</p>
                        <p className="text-xs text-indigo-300">from {dest.price}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Why Book Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-black text-white font-['Outfit'] mb-6">Why Book with SkyRoute?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: '💰', t: 'Best Price Guarantee', d: 'We match or beat any price you find elsewhere.' },
                { icon: '⚡', t: 'Instant Confirmation', d: 'Get your e-ticket in seconds — no waiting.' },
                { icon: '🛡️', t: '100% Secure', d: '256-bit SSL encryption on all transactions.' },
              ].map(({ icon, t, d }) => (
                <div key={t} className="glass-card p-5 flex items-start gap-4">
                  <span className="text-3xl">{icon}</span>
                  <div><p className="font-bold text-white mb-1">{t}</p><p className="text-sm text-white/60">{d}</p></div>
                </div>
              ))}
            </div>
          </section>

          {/* SEO Content */}
          <section className="mb-16 prose prose-invert max-w-none">
            <h2 className="text-2xl font-black text-white font-['Outfit'] mb-4">{title.replace(' | SkyRoute', '')} — Complete Guide</h2>
            <p className="text-white/60 leading-relaxed">
              SkyRoute is India's most trusted travel booking platform, offering the lowest prices on flights, hotels, holiday packages, trains, buses, and cabs.
              With over 5 crore happy travellers, we bring you exclusive deals and instant booking confirmation.
              Whether you are looking for {type === 'hotel-city' ? 'luxury hotels or budget stays' : 'cheap flights or premium airlines'},
              SkyRoute has you covered with the best prices and 24/7 customer support.
            </p>
            <p className="text-white/60 leading-relaxed mt-4">
              Our platform compares thousands of options in real-time to find you the best deal.
              Book securely online with our encrypted payment gateway and get instant e-tickets and vouchers.
              With our price match guarantee, you can be confident you're getting the lowest possible price.
            </p>
          </section>

          {/* FAQ Section */}
          <section>
            <h2 className="text-2xl font-black text-white font-['Outfit'] mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {pageFaqs.map((faq, i) => (
                <div key={i} className="glass-card p-5">
                  <h3 className="font-bold text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
