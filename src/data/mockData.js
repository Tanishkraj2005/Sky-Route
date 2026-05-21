// Trending destinations
export const trendingDestinations = [
  {
    id: 1,
    city: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    price: '₹28,999',
    tag: 'Trending',
    rating: 4.8,
    description: 'City of Gold and Luxury',
  },
  {
    id: 2,
    city: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    price: '₹32,999',
    tag: 'Hot Deal',
    rating: 4.9,
    description: 'Island of Gods',
  },
  {
    id: 3,
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
    price: '₹55,999',
    tag: 'Popular',
    rating: 4.7,
    description: 'City of Love & Light',
  },
  {
    id: 4,
    city: 'Maldives',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80',
    price: '₹65,999',
    tag: 'Luxury',
    rating: 5.0,
    description: 'Paradise on Earth',
  },
  {
    id: 5,
    city: 'Singapore',
    country: 'Singapore',
    image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=600&q=80',
    price: '₹38,999',
    tag: 'Family',
    rating: 4.8,
    description: 'Lion City of Asia',
  },
  {
    id: 6,
    city: 'Bangkok',
    country: 'Thailand',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&q=80',
    price: '₹22,999',
    tag: 'Budget',
    rating: 4.6,
    description: 'Temple City & Street Food',
  },
  {
    id: 7,
    city: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80',
    price: '₹72,999',
    tag: 'Romantic',
    rating: 4.9,
    description: 'Aegean Dream',
  },
  {
    id: 8,
    city: 'Goa',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80',
    price: '₹8,999',
    tag: 'Beach',
    rating: 4.5,
    description: 'Sun, Sand & Party',
  },
]

// Popular flight routes
export const popularRoutes = [
  { from: 'Delhi', to: 'Dubai', fromCode: 'DEL', toCode: 'DXB', price: '₹12,499', duration: '3h 45m', airline: 'IndiGo' },
  { from: 'Mumbai', to: 'Singapore', fromCode: 'BOM', toCode: 'SIN', price: '₹14,999', duration: '5h 30m', airline: 'Air India' },
  { from: 'Bangalore', to: 'Bangkok', fromCode: 'BLR', toCode: 'BKK', price: '₹11,299', duration: '4h 15m', airline: 'SpiceJet' },
  { from: 'Chennai', to: 'Colombo', fromCode: 'MAA', toCode: 'CMB', price: '₹6,499', duration: '1h 20m', airline: 'IndiGo' },
  { from: 'Delhi', to: 'London', fromCode: 'DEL', toCode: 'LHR', price: '₹38,999', duration: '9h 15m', airline: 'British Airways' },
  { from: 'Mumbai', to: 'New York', fromCode: 'BOM', toCode: 'JFK', price: '₹55,999', duration: '16h 30m', airline: 'Air India' },
]

// Featured hotels
export const featuredHotels = [
  {
    id: 1,
    name: 'The Oberoi, Dubai',
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80',
    price: '₹12,500',
    rating: 4.9,
    reviews: 2847,
    amenities: ['Pool', 'Spa', 'Gym', 'WiFi'],
    category: '5 Star',
    discount: '30% OFF',
  },
  {
    id: 2,
    name: 'Six Senses Zighy Bay',
    city: 'Maldives',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80',
    price: '₹45,000',
    rating: 5.0,
    reviews: 1203,
    amenities: ['Private Beach', 'Spa', 'Diving', 'WiFi'],
    category: 'Resort',
    discount: '20% OFF',
  },
  {
    id: 3,
    name: 'Marina Bay Sands',
    city: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80',
    price: '₹22,000',
    rating: 4.8,
    reviews: 5621,
    amenities: ['Infinity Pool', 'Casino', 'Spa', 'WiFi'],
    category: '5 Star',
    discount: '15% OFF',
  },
  {
    id: 4,
    name: 'The Taj Mahal Palace',
    city: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=600&q=80',
    price: '₹15,000',
    rating: 4.9,
    reviews: 3892,
    amenities: ['Pool', 'Spa', 'Restaurant', 'WiFi'],
    category: '5 Star',
    discount: '25% OFF',
  },
]

// Holiday packages
export const holidayPackages = [
  {
    id: 1,
    title: 'Bali Bliss 5N/6D',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    price: '₹42,999',
    originalPrice: '₹58,999',
    duration: '5 Nights / 6 Days',
    includes: ['Flight', 'Hotel', 'Meals', 'Transfers'],
    rating: 4.8,
    reviews: 1247,
    tag: 'Best Seller',
  },
  {
    id: 2,
    title: 'Dubai Luxury 4N/5D',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    price: '₹55,999',
    originalPrice: '₹75,999',
    duration: '4 Nights / 5 Days',
    includes: ['Flight', '5-Star Hotel', 'Breakfast', 'Desert Safari'],
    rating: 4.9,
    reviews: 892,
    tag: 'Luxury',
  },
  {
    id: 3,
    title: 'Kerala Backwaters 3N/4D',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80',
    price: '₹18,999',
    originalPrice: '₹26,999',
    duration: '3 Nights / 4 Days',
    includes: ['Houseboat', 'Meals', 'Transfers', 'Sightseeing'],
    rating: 4.7,
    reviews: 2103,
    tag: 'Nature',
  },
  {
    id: 4,
    title: 'Europe Dream 8N/9D',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80',
    price: '₹1,25,999',
    originalPrice: '₹1,65,999',
    duration: '8 Nights / 9 Days',
    includes: ['Flight', 'Hotels', 'Breakfast', 'Visa', 'Tours'],
    rating: 4.8,
    reviews: 543,
    tag: 'Premium',
  },
]

// Testimonials
export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    rating: 5,
    review: 'SkyRoute made our Maldives honeymoon absolutely perfect! The booking was seamless, prices were the best we found, and the customer service was exceptional.',
    trip: 'Maldives Honeymoon Package',
    date: 'March 2024',
  },
  {
    id: 2,
    name: 'Rahul Gupta',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
    rating: 5,
    review: 'Booked my Dubai trip through SkyRoute and saved ₹15,000 compared to other platforms. The UI is incredibly easy to use and the flight tracking is brilliant!',
    trip: 'Dubai Business Trip',
    date: 'April 2024',
  },
  {
    id: 3,
    name: 'Anjali Patel',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali',
    rating: 5,
    review: 'From flight booking to hotel check-in, everything was flawless. SkyRoute is hands down the best travel platform in India. Highly recommended!',
    trip: 'Bali Family Vacation',
    date: 'May 2024',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
    rating: 5,
    review: 'The premium UI is a joy to use and the deals are unbeatable. Got business class to London at economy prices using the SkyRoute fare alerts!',
    trip: 'London Business Class',
    date: 'June 2024',
  },
]

// Blog posts
export const blogPosts = [
  {
    id: 1,
    title: 'Top 10 Places to Visit in Goa: Ultimate Travel Guide 2024',
    slug: 'top-10-places-to-visit-in-goa',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80',
    category: 'Destinations',
    author: 'Meera Nair',
    date: 'June 15, 2024',
    readTime: '8 min read',
    excerpt: 'Discover the most stunning beaches, historic churches, and vibrant nightlife that Goa has to offer in this comprehensive travel guide.',
  },
  {
    id: 2,
    title: 'Best Time to Visit Dubai: Month-by-Month Weather Guide',
    slug: 'best-time-to-visit-dubai',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    category: 'Travel Tips',
    author: 'Arjun Mehta',
    date: 'June 10, 2024',
    readTime: '6 min read',
    excerpt: 'Planning a trip to Dubai? Find out the best months to visit, what to expect weather-wise, and how to score the best deals.',
  },
  {
    id: 3,
    title: 'Budget International Trips from India Under ₹50,000',
    slug: 'budget-international-trips-from-india',
    image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&q=80',
    category: 'Budget Travel',
    author: 'Sneha Reddy',
    date: 'June 5, 2024',
    readTime: '10 min read',
    excerpt: 'Think international travel is expensive? Think again! We have curated 10 amazing destinations you can visit from India for under ₹50,000.',
  },
]

// FAQs
export const faqs = [
  {
    q: 'How do I book a flight on SkyRoute?',
    a: 'Booking a flight is simple! Enter your departure city, destination, travel dates, and number of travellers in the search form. Browse available flights, select your preferred option, and complete the payment securely.',
  },
  {
    q: 'Is it safe to pay on SkyRoute?',
    a: 'Absolutely! SkyRoute uses 256-bit SSL encryption and is PCI-DSS compliant. We accept all major credit/debit cards, UPI, net banking, and wallets with 100% secure transactions.',
  },
  {
    q: 'Can I cancel or modify my booking?',
    a: 'Yes, you can cancel or modify your booking from your dashboard. Cancellation policies vary by airline/hotel. Most bookings can be cancelled within 24 hours for a full refund.',
  },
  {
    q: 'How do I get the best flight deals?',
    a: 'Enable fare alerts for your preferred routes, book 6-8 weeks in advance for domestic flights and 2-3 months for international. Check our Offers page daily for flash deals.',
  },
  {
    q: 'Does SkyRoute offer travel insurance?',
    a: 'Yes! We partner with leading insurance providers to offer comprehensive travel insurance covering trip cancellation, medical emergencies, baggage loss, and flight delays.',
  },
  {
    q: 'How do I earn and use SkyRoute rewards?',
    a: 'Earn SkyCoins on every booking — 1 SkyCoins per ₹100 spent. Redeem them for discounts on future bookings. Loyal members get access to exclusive deals and priority customer support.',
  },
]

// Offers
export const currentOffers = [
  {
    id: 1,
    title: 'Flat ₹3000 OFF',
    description: 'On international flights booked this week',
    code: 'SKYFLY3000',
    validity: '2024-07-31',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80',
    category: 'Flights',
    bgGradient: 'from-indigo-600 to-purple-600',
  },
  {
    id: 2,
    title: '30% OFF Hotels',
    description: 'At 500+ premium hotels across India',
    code: 'SKYHOTEL30',
    validity: '2024-07-15',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80',
    category: 'Hotels',
    bgGradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 3,
    title: 'EMI at 0% Interest',
    description: 'On holiday packages above ₹25,000',
    code: 'SKYEMI',
    validity: '2024-08-31',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80',
    category: 'Packages',
    bgGradient: 'from-cyan-500 to-teal-600',
  },
]

// Airlines
export const airlines = [
  { name: 'IndiGo', code: '6E', logo: '✈️', color: '#1A1A6E' },
  { name: 'Air India', code: 'AI', logo: '🛫', color: '#C8102E' },
  { name: 'SpiceJet', code: 'SG', logo: '🌶️', color: '#FF0000' },
  { name: 'Vistara', code: 'UK', logo: '💜', color: '#702F8A' },
  { name: 'GoFirst', code: 'G8', logo: '🟢', color: '#00843D' },
  { name: 'AirAsia', code: 'I5', logo: '🔴', color: '#FF0000' },
]

// Indian cities for search
export const indianCities = [
  { name: 'New Delhi', code: 'DEL', airport: 'Indira Gandhi International Airport' },
  { name: 'Mumbai', code: 'BOM', airport: 'Chhatrapati Shivaji Maharaj International Airport' },
  { name: 'Bangalore', code: 'BLR', airport: 'Kempegowda International Airport' },
  { name: 'Chennai', code: 'MAA', airport: 'Chennai International Airport' },
  { name: 'Kolkata', code: 'CCU', airport: 'Netaji Subhas Chandra Bose International Airport' },
  { name: 'Hyderabad', code: 'HYD', airport: 'Rajiv Gandhi International Airport' },
  { name: 'Pune', code: 'PNQ', airport: 'Pune Airport' },
  { name: 'Ahmedabad', code: 'AMD', airport: 'Sardar Vallabhbhai Patel International Airport' },
  { name: 'Goa', code: 'GOI', airport: 'Goa International Airport' },
  { name: 'Kochi', code: 'COK', airport: 'Cochin International Airport' },
  { name: 'Jaipur', code: 'JAI', airport: 'Jaipur International Airport' },
  { name: 'Lucknow', code: 'LKO', airport: 'Chaudhary Charan Singh International Airport' },
]

// International cities
export const internationalCities = [
  { name: 'Dubai', code: 'DXB', airport: 'Dubai International Airport' },
  { name: 'Singapore', code: 'SIN', airport: 'Changi Airport' },
  { name: 'London', code: 'LHR', airport: 'Heathrow Airport' },
  { name: 'New York', code: 'JFK', airport: 'John F. Kennedy International Airport' },
  { name: 'Bangkok', code: 'BKK', airport: 'Suvarnabhumi Airport' },
  { name: 'Paris', code: 'CDG', airport: 'Charles de Gaulle Airport' },
  { name: 'Bali', code: 'DPS', airport: 'Ngurah Rai International Airport' },
  { name: 'Colombo', code: 'CMB', airport: 'Bandaranaike International Airport' },
  { name: 'Kuala Lumpur', code: 'KUL', airport: 'Kuala Lumpur International Airport' },
  { name: 'Tokyo', code: 'NRT', airport: 'Narita International Airport' },
]

// Indian trains
export const popularTrains = [
  { id: 1, name: 'Vande Bharat Exp', number: '22436', from: 'New Delhi', to: 'Varanasi', departureTime: '06:00', arrivalTime: '14:00', duration: '8h 00m', price: '₹1,750', classes: ['CC', 'EC'], type: 'Premium' },
  { id: 2, name: 'Rajdhani Express', number: '12951', from: 'Mumbai', to: 'New Delhi', departureTime: '17:00', arrivalTime: '08:30', duration: '15h 30m', price: '₹2,850', classes: ['1A', '2A', '3A'], type: 'Superfast' },
  { id: 3, name: 'Shatabdi Express', number: '12009', from: 'Mumbai', to: 'Ahmedabad', departureTime: '06:25', arrivalTime: '12:45', duration: '6h 20m', price: '₹1,150', classes: ['CC', 'EC'], type: 'Superfast' },
  { id: 4, name: 'Tejas Express', number: '22672', from: 'Madurai', to: 'Chennai', departureTime: '15:00', arrivalTime: '21:15', duration: '6h 15m', price: '₹1,350', classes: ['CC', 'EC'], type: 'Premium' },
]

export const popularBuses = [
  { id: 1, operator: 'IntrCity SmartBus', from: 'Delhi', to: 'Manali', departureTime: '19:30', arrivalTime: '08:30', duration: '13h 00m', price: '₹1,250', type: 'Volvo A/C Semi Sleeper', rating: 4.8 },
  { id: 2, operator: 'Zingbus', from: 'Mumbai', to: 'Pune', departureTime: '06:00', arrivalTime: '09:30', duration: '3h 30m', price: '₹450', type: 'A/C Seater', rating: 4.6 },
  { id: 3, operator: 'Orange Tours', from: 'Bangalore', to: 'Hyderabad', departureTime: '22:00', arrivalTime: '06:30', duration: '8h 30m', price: '₹1,100', type: 'A/C Sleeper', rating: 4.5 },
  { id: 4, operator: 'Kallada Travels', from: 'Chennai', to: 'Kochi', departureTime: '20:30', arrivalTime: '07:30', duration: '11h 00m', price: '₹1,450', type: 'Volvo A/C Sleeper', rating: 4.7 },
]

export const popularCabs = [
  { id: 1, type: 'Hatchback', models: 'WagonR, Swift', seats: 4, price: '₹2,450', includes: '100 kms • Tolls Extra', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0be2?w=400&q=80' },
  { id: 2, type: 'Sedan', models: 'Dzire, Etios', seats: 4, price: '₹2,850', includes: '100 kms • Tolls Extra', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&q=80' },
  { id: 3, type: 'SUV', models: 'Innova, Ertiga', seats: 6, price: '₹3,950', includes: '100 kms • Tolls Extra', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&q=80' },
  { id: 4, type: 'Premium', models: 'Camry, Accord', seats: 4, price: '₹5,500', includes: '100 kms • Tolls Extra', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80' },
]
