import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Plane, Hotel, MapPin, Bus, Train, Car, Globe, Umbrella,
  BookOpen, Tag, Phone, Mail, ArrowRight, Star
} from 'lucide-react'

// Custom social icons (lucide-react removed brand icons in v0.287+)
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
)
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const footerLinks = {
  flights: {
    title: 'Popular Flights',
    links: [
      { label: 'Delhi to Mumbai Flights', path: '/flights/delhi-to-mumbai' },
      { label: 'Mumbai to Goa Flights', path: '/flights/mumbai-to-goa' },
      { label: 'Delhi to Dubai Flights', path: '/flights/delhi-to-dubai' },
      { label: 'Bangalore to Delhi Flights', path: '/flights/bangalore-to-delhi' },
      { label: 'Cheap Flights India', path: '/cheap-flights-india' },
      { label: 'International Flights', path: '/flights/international' },
    ],
  },
  hotels: {
    title: 'Popular Hotels',
    links: [
      { label: 'Hotels in Goa', path: '/hotels-in-goa' },
      { label: 'Hotels in Mumbai', path: '/hotels/mumbai' },
      { label: 'Hotels in Delhi', path: '/hotels/delhi' },
      { label: 'Best Hotels in Manali', path: '/best-hotels-in-manali' },
      { label: 'Beach Resorts India', path: '/hotels/beach-resorts' },
      { label: 'Budget Hotels India', path: '/hotels/budget' },
    ],
  },
  holidays: {
    title: 'Holiday Packages',
    links: [
      { label: 'Honeymoon Packages Maldives', path: '/honeymoon-packages-maldives' },
      { label: 'Weekend Trips from Delhi', path: '/weekend-trips-from-delhi' },
      { label: 'Europe Tour Packages', path: '/holidays/europe' },
      { label: 'Bali Holiday Packages', path: '/holidays/bali' },
      { label: 'Dubai Tour Packages', path: '/holidays/dubai' },
      { label: 'Kerala Tour Packages', path: '/holidays/kerala' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About SkyRoute', path: '/about' },
      { label: 'Careers', path: '/careers' },
      { label: 'Press & Media', path: '/press' },
      { label: 'Travel Blog', path: '/blog' },
      { label: 'Partner with Us', path: '/partner' },
      { label: 'Investor Relations', path: '/investors' },
    ],
  },
  support: {
    title: 'Support',
    links: [
      { label: 'Help Center', path: '/help' },
      { label: 'Track Booking', path: '/track-booking' },
      { label: 'Cancellation Policy', path: '/cancellation-policy' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Terms of Service', path: '/terms' },
      { label: 'Sitemap', path: '/sitemap' },
    ],
  },
}

const socialLinks = [
  { icon: TwitterIcon, label: 'Twitter', href: 'https://twitter.com/skyroute', color: 'hover:text-sky-400' },
  { icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com/skyroute', color: 'hover:text-pink-400' },
  { icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com/skyroute', color: 'hover:text-blue-400' },
  { icon: YoutubeIcon, label: 'YouTube', href: 'https://youtube.com/skyroute', color: 'hover:text-red-400' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com/company/skyroute', color: 'hover:text-blue-300' },
]

export default function Footer() {
  return (
    <footer className="bg-[#050510] border-t border-white/5 mt-20">
      {/* Newsletter CTA */}
      <div className="bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-cyan-600/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Get Exclusive Travel Deals</h3>
              <p className="text-white/60">Subscribe to our newsletter and never miss a deal again.</p>
            </div>
            <div className="flex gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="input-dark flex-1 lg:w-80"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary whitespace-nowrap flex items-center gap-2"
              >
                Subscribe <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
        {/* Logo & Description */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Plane className="w-5 h-5 text-white" fill="white" />
              </div>
              <span className="text-xl font-black font-['Outfit'] gradient-text">SkyRoute</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              India's fastest growing travel platform. Book flights, hotels, holidays & more at the best prices.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 glass rounded-xl flex items-center justify-center text-white/50 ${color} transition-all duration-300 hover:scale-110`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Link Columns */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      className="text-sm text-white/50 hover:text-indigo-400 transition-colors duration-300 hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { icon: '🔒', label: '100% Secure Payments', sub: 'PCI DSS Compliant' },
            { icon: '🏆', label: 'Best Price Guarantee', sub: 'Or we refund the difference' },
            { icon: '📞', label: '24/7 Customer Support', sub: '+91-1800-XXX-XXXX' },
            { icon: '⭐', label: '4.8/5 Rating', sub: '50 Lakh+ happy travellers' },
          ].map(({ icon, label, sub }) => (
            <div key={label} className="glass rounded-2xl p-4 flex items-start gap-3">
              <span className="text-2xl">{icon}</span>
              <div>
                <p className="text-sm font-semibold text-white">{label}</p>
                <p className="text-xs text-white/50">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Popular Searches */}
        <div className="mb-12">
          <h4 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-4">Popular Searches</h4>
          <div className="flex flex-wrap gap-2">
            {[
              'Flights to Dubai', 'Hotels in Goa', 'Bali Tour Package', 'Maldives Honeymoon',
              'Delhi to Mumbai Flight', 'Manali Hotels', 'Europe Package', 'Budget International Travel',
              'Flights to Singapore', 'Kerala Backwaters', 'Weekend Getaway Delhi', 'Flights to Bangkok',
            ].map((term) => (
              <span
                key={term}
                className="tag cursor-pointer hover:bg-indigo-500/25 transition-all text-xs"
              >
                {term}
              </span>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="divider mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} SkyRoute Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-white/40 hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-xs text-white/40 hover:text-white/70 transition-colors">Terms of Service</Link>
            <Link to="/sitemap" className="text-xs text-white/40 hover:text-white/70 transition-colors">Sitemap</Link>
          </div>
        </div>

        {/* SEO Text */}
        <div className="mt-8 text-xs text-white/25 leading-relaxed">
          <p>
            SkyRoute is India's leading online travel platform offering the lowest prices on flights, hotels, holiday packages, trains, and buses.
            Compare prices from 400+ airlines and 5,00,000+ hotels. Book domestic flights, international flights, budget hotels, luxury resorts,
            honeymoon packages, adventure tours, and more. Trusted by 5 crore+ travellers across India.
          </p>
        </div>
      </div>
    </footer>
  )
}
