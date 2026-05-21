import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Star, MapPin, Clock, Plane, Hotel, Calendar,
  Thermometer, Camera, Utensils, Music, CheckCircle, Heart, ArrowRight
} from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { trendingDestinations, featuredHotels } from '../data/mockData.js'
import { useWishlistStore } from '../store/index.js'
import toast from 'react-hot-toast'

// Rich per-destination content
const destinationContent = {
  dubai: {
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600&q=80',
      'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=600&q=80',
      'https://images.unsplash.com/photo-1546412414-e1885259563a?w=600&q=80',
    ],
    bestTime: 'November – March',
    climate: '22°C – 35°C',
    language: 'Arabic / English',
    currency: 'AED (Dirham)',
    about: 'Dubai is a city of superlatives — the tallest building, the largest mall, and man-made islands that defy imagination. A perfect blend of futuristic skyline and ancient souks, Dubai offers an unforgettable experience for every traveller.',
    highlights: ['Burj Khalifa', 'Dubai Mall & Fountain', 'Palm Jumeirah', 'Gold & Spice Souks', 'Desert Safari', 'Dubai Frame'],
    foodTips: 'Try authentic Emirati cuisine like Al Harees and Machboos. Deira\'s old city has the best street food.',
    thingsToDo: [
      { icon: Camera, label: 'Visit Burj Khalifa', desc: 'Go to the top observation deck for panoramic city views' },
      { icon: Utensils, label: 'Dubai Food Tour', desc: 'Explore spice souks and taste authentic Emirati food' },
      { icon: Music, label: 'Desert Safari', desc: 'Dune bashing, camel rides and traditional Bedouin dinner' },
      { icon: Plane, label: 'Seaplane Tour', desc: 'See the Palm and The World Islands from above' },
    ],
  },
  bali: {
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=600&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80',
      'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?w=600&q=80',
    ],
    bestTime: 'April – October',
    climate: '26°C – 33°C',
    language: 'Balinese / Indonesian',
    currency: 'IDR (Rupiah)',
    about: 'Known as the Island of Gods, Bali captivates visitors with its lush rice terraces, sacred Hindu temples, world-class surf beaches and vibrant arts scene. From Ubud\'s spiritual retreats to Seminyak\'s beach clubs, Bali has something magical for everyone.',
    highlights: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Kuta & Seminyak Beach', 'Mount Batur Sunrise Trek', 'Tegallalang', 'Sacred Monkey Forest'],
    foodTips: 'Must-try: Nasi Goreng, Babi Guling, Satay. Warung Babi Guling Ibu Oka in Ubud is legendary.',
    thingsToDo: [
      { icon: Camera, label: 'Temple Hopping', desc: 'Visit Tanah Lot, Uluwatu and Besakih temples' },
      { icon: Utensils, label: 'Cooking Class', desc: 'Learn to make traditional Balinese dishes from scratch' },
      { icon: Music, label: 'Kecak Dance', desc: 'Watch the stunning fire dance at sunset in Uluwatu' },
      { icon: Plane, label: 'Volcano Hike', desc: 'Trek Mount Batur at dawn for breathtaking sunrise views' },
    ],
  },
  paris: {
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80',
      'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=600&q=80',
      'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=600&q=80',
    ],
    bestTime: 'April – June, September – November',
    climate: '5°C – 25°C',
    language: 'French',
    currency: 'EUR (Euro)',
    about: 'The City of Light needs no introduction. Paris enchants with its iconic Eiffel Tower, world-class art at the Louvre, cobbled Montmartre streets, and an unrivalled café culture. Romantic, sophisticated and utterly captivating at every corner.',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Montmartre', 'Champs-Élysées', 'Versailles Palace'],
    foodTips: 'Croissants at Du Pain et des Idées, steak frites at Le Relais de l\'Entrecôte, and crêpes by the Seine.',
    thingsToDo: [
      { icon: Camera, label: 'Eiffel Tower', desc: 'Watch the city sparkle from the top floor at night' },
      { icon: Utensils, label: 'French Cuisine', desc: 'Explore Parisian brasseries and patisseries' },
      { icon: Music, label: 'Seine River Cruise', desc: 'See Paris monuments from the water at sunset' },
      { icon: Plane, label: 'Day trip to Versailles', desc: 'Explore the magnificent Palace of Versailles gardens' },
    ],
  },
  maldives: {
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80',
      'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=600&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    ],
    bestTime: 'November – April',
    climate: '26°C – 31°C',
    language: 'Dhivehi / English',
    currency: 'MVR (Rufiyaa)',
    about: 'The Maldives is the ultimate tropical paradise — a chain of 1,200 coral islands with overwater bungalows, crystal-clear lagoons, and some of the world\'s best snorkelling and diving. Pure luxury in the middle of the Indian Ocean.',
    highlights: ['Overwater Villas', 'Snorkelling & Diving', 'Bioluminescent Beach', 'Whale Shark Watching', 'Underwater Restaurant', 'Sunset Dolphin Cruise'],
    foodTips: 'Fresh seafood, mas huni (tuna breakfast) and Maldivian curry. Try eating at a local "short eats" café.',
    thingsToDo: [
      { icon: Camera, label: 'Overwater Villa Stay', desc: 'Wake up above turquoise waters in a luxury resort' },
      { icon: Utensils, label: 'Underwater Dining', desc: 'Dine surrounded by marine life at Ithaa undersea restaurant' },
      { icon: Music, label: 'Bioluminescence Beach', desc: 'Watch the glowing plankton light up the shore at night' },
      { icon: Plane, label: 'Seaplane Transfer', desc: 'The iconic 30-minute seaplane ride to your island resort' },
    ],
  },
  singapore: {
    heroImage: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80',
      'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    ],
    bestTime: 'February – April',
    climate: '25°C – 33°C',
    language: 'English / Mandarin / Malay',
    currency: 'SGD (Singapore Dollar)',
    about: 'Singapore is a dazzling city-state where futuristic gardens meet colonial heritage, and world-class food hawker centres sit beside Michelin-starred restaurants. A marvel of modern urban planning with extraordinary cultural diversity.',
    highlights: ['Gardens by the Bay', 'Marina Bay Sands', 'Sentosa Island', 'Orchard Road', 'Little India & Chinatown', 'Universal Studios'],
    foodTips: 'Hawker centres are a must. Try Hainanese chicken rice, chilli crab, laksa and char kway teow.',
    thingsToDo: [
      { icon: Camera, label: 'Gardens by the Bay', desc: 'See the stunning Supertrees light up at night' },
      { icon: Utensils, label: 'Hawker Centre Tour', desc: 'Eat your way through Singapore\'s legendary food culture' },
      { icon: Music, label: 'Sentosa Island', desc: 'Universal Studios, S.E.A. Aquarium and beach clubs' },
      { icon: Plane, label: 'Marina Bay Sands', desc: 'Infinity pool with panoramic skyline views at 57 floors' },
    ],
  },
  bangkok: {
    heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600&q=80',
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&q=80',
      'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=600&q=80',
    ],
    bestTime: 'November – February',
    climate: '25°C – 35°C',
    language: 'Thai / English',
    currency: 'THB (Baht)',
    about: 'Bangkok is an electrifying metropolis of golden temples, bustling street markets, and vibrant nightlife. The city moves at a frenetic pace — from tuk-tuks weaving through traffic to serene monks at ancient wats. An assault on the senses in the best possible way.',
    highlights: ['Grand Palace & Wat Phra Kaew', 'Wat Arun', 'Chatuchak Weekend Market', 'Khao San Road', 'Floating Markets', 'Lumphini Park'],
    foodTips: 'Pad Thai, Som Tum, Tom Yum Goong. Street food at Or Tor Kor market is world-class.',
    thingsToDo: [
      { icon: Camera, label: 'Grand Palace Tour', desc: 'Explore the magnificent royal palace and Emerald Buddha' },
      { icon: Utensils, label: 'Street Food Walk', desc: 'Navigate Bangkok\'s incredible night food markets' },
      { icon: Music, label: 'Chao Phraya River', desc: 'Take a long-tail boat ride through Bangkok\'s canals' },
      { icon: Plane, label: 'Day trip to Ayutthaya', desc: 'Ancient temples and ruins of Thailand\'s former capital' },
    ],
  },
  santorini: {
    heroImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80',
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80',
      'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=600&q=80',
    ],
    bestTime: 'April – November',
    climate: '16°C – 30°C',
    language: 'Greek / English',
    currency: 'EUR (Euro)',
    about: 'Santorini is the crown jewel of the Aegean — a volcanic island with iconic white-washed villages perched dramatically on caldera cliffs. Famous for its sunsets, deep blue domes, fine wines and exquisite seafood, it\'s one of the world\'s most romantic destinations.',
    highlights: ['Oia Sunset', 'Caldera Views', 'Red & Black Beaches', 'Akrotiri Ruins', 'Santorini Wine Tours', 'Fira Town'],
    foodTips: 'Fresh seafood by the caldera in Oia. Try Fava (yellow split pea dip) and Tomatokeftedes (tomato fritters).',
    thingsToDo: [
      { icon: Camera, label: 'Oia Sunset', desc: 'The world\'s most celebrated sunset view from the village' },
      { icon: Utensils, label: 'Wine Tasting', desc: 'Tour volcanic vineyards and taste Assyrtiko white wine' },
      { icon: Music, label: 'Caldera Cruise', desc: 'Sail the volcanic caldera to hot springs and sea caves' },
      { icon: Plane, label: 'Akrotiri Ruins', desc: 'Explore a Minoan city buried by volcanic eruption 3,600 years ago' },
    ],
  },
  goa: {
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541480601022-2308c0f02487?w=600&q=80',
      'https://images.unsplash.com/photo-1526484786859-3b6e83d6a73f?w=600&q=80',
      'https://images.unsplash.com/photo-1447441041033-1c25a3f0bc4a?w=600&q=80',
    ],
    bestTime: 'November – February',
    climate: '20°C – 32°C',
    language: 'Konkani / English / Hindi',
    currency: 'INR (Rupee)',
    about: 'Goa — India\'s smallest state — is a paradise of golden beaches, Portuguese heritage, and vibrant nightlife. Whether you\'re looking for a laid-back beach retreat or a thrilling adventure, Goa delivers with its unique blend of Indian and Western culture.',
    highlights: ['Baga & Calangute Beach', 'Old Goa Churches', 'Dudhsagar Falls', 'Saturday Night Market', 'Spice Plantations', 'Fort Aguada'],
    foodTips: 'Prawn curry rice, fish thali, bebinca dessert. Seafood at Martin\'s Corner in Betalbatim is legendary.',
    thingsToDo: [
      { icon: Camera, label: 'Beach Hopping', desc: 'From party beaches in North Goa to serene ones in South' },
      { icon: Utensils, label: 'Goan Food Trail', desc: 'Fresh seafood, vindaloo and bebinca in beachside shacks' },
      { icon: Music, label: 'Dudhsagar Falls Trek', desc: 'Trek to one of India\'s tallest and most beautiful waterfalls' },
      { icon: Plane, label: 'Old Goa Churches', desc: 'Explore UNESCO World Heritage Portuguese-era churches' },
    ],
  },
}

const defaultContent = {
  heroImage: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80',
  gallery: [
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80',
    'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80',
  ],
  bestTime: 'Year Round',
  climate: '20°C – 30°C',
  language: 'Local / English',
  currency: 'Local Currency',
  about: 'A beautiful destination waiting to be explored. Discover its unique culture, cuisine and natural wonders on your next adventure.',
  highlights: ['Local Attractions', 'Cultural Sites', 'Natural Wonders', 'Local Markets', 'Guided Tours', 'Photography Spots'],
  foodTips: 'Try local cuisine and street food for the most authentic experience.',
  thingsToDo: [
    { icon: Camera, label: 'Sightseeing', desc: 'Explore iconic landmarks and scenic viewpoints' },
    { icon: Utensils, label: 'Local Food', desc: 'Discover authentic local cuisine and flavors' },
    { icon: Music, label: 'Cultural Experience', desc: 'Immerse yourself in local traditions and culture' },
    { icon: Plane, label: 'Day Trips', desc: 'Explore nearby attractions and hidden gems' },
  ],
}

export default function DestinationDetail() {
  const { city } = useParams()
  const navigate = useNavigate()
  const { addItem, removeItem, isWishlisted } = useWishlistStore()

  const dest = trendingDestinations.find(d => d.city.toLowerCase() === city?.toLowerCase()) || {
    id: 99, city: city ? city.charAt(0).toUpperCase() + city.slice(1) : 'Unknown', country: '', price: '₹20,000',
    tag: 'Explore', rating: 4.5, description: 'A wonderful destination', image: defaultContent.heroImage
  }

  const content = destinationContent[city?.toLowerCase()] || defaultContent
  const wishlisted = isWishlisted(dest.id)
  const relatedHotels = featuredHotels.filter(h => h.city.toLowerCase() === city?.toLowerCase())

  const toggleWishlist = () => {
    if (wishlisted) { removeItem(dest.id); toast.success('Removed from wishlist') }
    else { addItem({ ...dest, type: 'destination' }); toast.success('Saved to wishlist ❤️') }
  }

  const touristDestSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    'name': dest.city,
    'description': content.about,
    'url': `https://skyroute.in/destinations/${city?.toLowerCase()}`,
    'image': content.heroImage,
    'touristType': ['Family', 'Couple', 'Solo', 'Adventure'],
    'includesAttraction': content.highlights.map(h => ({
      '@type': 'TouristAttraction',
      'name': h,
    })),
    'geo': {
      '@type': 'GeoCoordinates',
    },
  }

  return (
    <>
      <SEOHead
        title={`${dest.city} Travel Guide 2026 - Best Time, Things to Do & Hotels`}
        description={`Plan your trip to ${dest.city}${dest.country ? ', ' + dest.country : ''}. Discover best time to visit, top ${dest.city} attractions, hotels & cheap flights from India on SkyRoute.`}
        keywords={`${dest.city} travel guide, ${dest.city} tourism, things to do in ${dest.city}, hotels in ${dest.city}, ${dest.city} trip, visit ${dest.city}, ${dest.city} holiday packages`}
        ogImage={content.heroImage}
        canonicalUrl={`https://skyroute.in/destinations/${city?.toLowerCase()}`}
        structuredData={touristDestSchema}
        breadcrumbs={[
          { name: 'Destinations', url: '/destinations' },
          { name: dest.city, url: `/destinations/${city?.toLowerCase()}` }
        ]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">

        {/* Hero */}
        <div className="relative h-[55vh] min-h-[400px] overflow-hidden">
          <img src={content.heroImage} alt={dest.city} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#0a0a1a]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="absolute top-6 left-6 w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/20 transition-all text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Wishlist */}
          <button
            onClick={toggleWishlist}
            className={`absolute top-6 right-6 w-10 h-10 glass rounded-xl flex items-center justify-center transition-all hover:scale-110 ${wishlisted ? 'bg-red-500/30' : 'hover:bg-white/20'}`}
          >
            <Heart className={`w-5 h-5 ${wishlisted ? 'fill-red-500 text-red-500' : 'text-white'}`} />
          </button>

          {/* Hero Content */}
          <div className="absolute bottom-8 left-6 right-6">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="tag mb-3 inline-block">{dest.tag}</span>
              <h1 className="text-4xl sm:text-6xl font-black text-white font-['Outfit'] mb-2">{dest.city}</h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-white/80">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span className="text-sm">{dest.country}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-bold text-amber-400">{dest.rating}</span>
                </div>
                <span className="text-sm font-bold text-indigo-300">Flights from {dest.price}</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">

              {/* About */}
              <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h2 className="text-2xl font-black text-white font-['Outfit'] mb-4">About {dest.city}</h2>
                <p className="text-white/70 leading-relaxed text-base">{content.about}</p>
              </motion.section>

              {/* Photo Gallery */}
              <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h2 className="text-2xl font-black text-white font-['Outfit'] mb-4">Gallery</h2>
                <div className="grid grid-cols-3 gap-3">
                  {content.gallery.map((img, i) => (
                    <div key={i} className="aspect-square rounded-2xl overflow-hidden group">
                      <img src={img} alt={`${dest.city} ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Top Highlights */}
              <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h2 className="text-2xl font-black text-white font-['Outfit'] mb-4">Top Highlights</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {content.highlights.map((item, i) => (
                    <div key={i} className="glass-card p-4 flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                      <span className="text-sm text-white font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Things To Do */}
              <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <h2 className="text-2xl font-black text-white font-['Outfit'] mb-4">Things To Do</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.thingsToDo.map(({ icon: Icon, label, desc }, i) => (
                    <div key={i} className="glass-card p-5 flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-indigo-400" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold mb-1">{label}</h3>
                        <p className="text-sm text-white/60">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Food Tips */}
              <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <div className="glass-card p-6 bg-gradient-to-br from-amber-900/20 to-orange-900/10">
                  <div className="flex items-center gap-3 mb-3">
                    <Utensils className="w-5 h-5 text-amber-400" />
                    <h2 className="text-lg font-bold text-white">Food & Dining Tips</h2>
                  </div>
                  <p className="text-white/70 leading-relaxed">{content.foodTips}</p>
                </div>
              </motion.section>

              {/* Related Hotels */}
              {relatedHotels.length > 0 && (
                <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-black text-white font-['Outfit']">Top Hotels in {dest.city}</h2>
                    <Link to="/hotels" className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold flex items-center gap-1">
                      View all <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedHotels.map(hotel => (
                      <div key={hotel.id} className="glass-card overflow-hidden group">
                        <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                          <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                          <div className="absolute top-3 left-3"><span className="badge-deal">{hotel.discount}</span></div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-white mb-1">{hotel.name}</h3>
                          <div className="flex items-center gap-1 mb-3">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span className="text-sm text-amber-400 font-semibold">{hotel.rating}</span>
                            <span className="text-xs text-white/40 ml-1">({hotel.reviews.toLocaleString()} reviews)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-lg font-black text-white">{hotel.price}</span>
                              <span className="text-xs text-white/50 ml-1">/night</span>
                            </div>
                            <Link to={`/hotels/book/${hotel.id}`} className="btn-primary text-sm py-2 px-4">Book Now</Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">

              {/* Quick Info */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 sticky top-24">
                <h3 className="text-lg font-bold text-white mb-4">Trip Essentials</h3>
                <div className="space-y-4">
                  {[
                    { icon: Calendar, label: 'Best Time', value: content.bestTime },
                    { icon: Thermometer, label: 'Climate', value: content.climate },
                    { icon: MapPin, label: 'Language', value: content.language },
                    { icon: Clock, label: 'Currency', value: content.currency },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-xs text-white/40 font-semibold uppercase tracking-wider">{label}</p>
                        <p className="text-sm text-white font-semibold mt-0.5">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-5 mt-5 space-y-3">
                  <motion.button
                    onClick={() => navigate(`/flights?to=${dest.city}`)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full py-3 flex items-center justify-center gap-2"
                  >
                    <Plane className="w-4 h-4" /> Search Flights
                  </motion.button>
                  <motion.button
                    onClick={() => navigate(`/hotels?city=${dest.city}`)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-ghost w-full py-3 flex items-center justify-center gap-2"
                  >
                    <Hotel className="w-4 h-4" /> Find Hotels
                  </motion.button>
                  <motion.button
                    onClick={() => navigate(`/holidays`)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-xl glass border border-white/10 text-white/70 hover:text-white hover:bg-white/8 transition-all flex items-center justify-center gap-2 text-sm font-medium"
                  >
                    🌴 View Holiday Packages
                  </motion.button>
                </div>
              </motion.div>

              {/* More Destinations */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
                <h3 className="text-base font-bold text-white mb-4">Explore More</h3>
                <div className="space-y-2">
                  {trendingDestinations.filter(d => d.city.toLowerCase() !== city?.toLowerCase()).slice(0, 5).map(d => (
                    <Link key={d.id} to={`/destinations/${d.city.toLowerCase()}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/8 transition-all group">
                      <img src={d.image} alt={d.city} className="w-12 h-12 rounded-xl object-cover" loading="lazy" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">{d.city}</p>
                        <p className="text-xs text-white/50">{d.country} · from {d.price}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-indigo-400 transition-all group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
                <Link to="/destinations" className="flex items-center justify-center gap-2 mt-4 text-sm text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
                  View all destinations <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}
