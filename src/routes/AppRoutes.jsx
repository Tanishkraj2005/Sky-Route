import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

const Home = lazy(() => import('../pages/Home.jsx'))
const Flights = lazy(() => import('../pages/Flights.jsx'))
const Hotels = lazy(() => import('../pages/Hotels.jsx'))
const Holidays = lazy(() => import('../pages/Holidays.jsx'))
const Trains = lazy(() => import('../pages/Trains.jsx'))
const Buses = lazy(() => import('../pages/Buses.jsx'))
const Cabs = lazy(() => import('../pages/Cabs.jsx'))
const Offers = lazy(() => import('../pages/Offers.jsx'))
const Blog = lazy(() => import('../pages/Blog.jsx'))
const BlogPost = lazy(() => import('../pages/BlogPost.jsx'))
const FlightBooking = lazy(() => import('../pages/FlightBooking.jsx'))
const HotelBooking = lazy(() => import('../pages/HotelBooking.jsx'))
const TrainBooking = lazy(() => import('../pages/TrainBooking.jsx'))
const BusBooking = lazy(() => import('../pages/BusBooking.jsx'))
const CabBooking = lazy(() => import('../pages/CabBooking.jsx'))
const HolidayBooking = lazy(() => import('../pages/HolidayBooking.jsx'))
const Login = lazy(() => import('../pages/auth/Login.jsx'))
const Register = lazy(() => import('../pages/auth/Register.jsx'))
const Dashboard = lazy(() => import('../pages/Dashboard.jsx'))
const Wishlist = lazy(() => import('../pages/Wishlist.jsx'))
const Destinations = lazy(() => import('../pages/Destinations.jsx'))
const DestinationDetail = lazy(() => import('../pages/DestinationDetail.jsx'))
const NotFound = lazy(() => import('../pages/NotFound.jsx'))
const SEOLanding = lazy(() => import('../pages/SEOLanding.jsx'))

function PageLoader() {
  return (
    <div className="min-h-screen hero-gradient flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="text-2xl">✈️</span>
        </div>
        <p className="text-white/60 text-sm mt-2">Loading...</p>
      </div>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />

          {/* Booking modules */}
          <Route path="flights" element={<Flights />} />
          <Route path="flights/search" element={<Flights />} />
          <Route path="flights/book/:id" element={<FlightBooking />} />
          <Route path="flights/:route" element={<SEOLanding />} />
          <Route path="cheap-flights-india" element={<SEOLanding />} />

          <Route path="hotels" element={<Hotels />} />
          <Route path="hotels/search" element={<Hotels />} />
          <Route path="hotels/book/:id" element={<HotelBooking />} />
          <Route path="hotels/:city" element={<SEOLanding />} />

          <Route path="holidays" element={<Holidays />} />
          <Route path="holidays/book/:id" element={<HolidayBooking />} />
          <Route path="holidays/:id" element={<Holidays />} />
          <Route path="honeymoon-packages-:destination" element={<SEOLanding />} />
          <Route path="weekend-trips-from-:city" element={<SEOLanding />} />

          <Route path="trains" element={<Trains />} />
          <Route path="trains/book/:id" element={<TrainBooking />} />
          <Route path="buses" element={<Buses />} />
          <Route path="buses/book/:id" element={<BusBooking />} />
          <Route path="cabs" element={<Cabs />} />
          <Route path="cabs/book/:id" element={<CabBooking />} />
          <Route path="offers" element={<Offers />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="destinations" element={<Destinations />} />
          <Route path="destinations/:city" element={<DestinationDetail />} />
          <Route path="wishlist" element={<Wishlist />} />

          {/* Auth */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Protected */}
          <Route path="dashboard/*" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />

          {/* SEO catch-all landing pages */}
          <Route path="hotels-in-:city" element={<SEOLanding />} />
          <Route path="best-hotels-in-:city" element={<SEOLanding />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
