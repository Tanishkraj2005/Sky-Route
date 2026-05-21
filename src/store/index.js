import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Auth Store
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      loading: false,
      setUser: (user) => set({ user }),
      setLoading: (loading) => set({ loading }),
      logout: () => set({ user: null }),
    }),
    { name: 'skyroute-auth' }
  )
)

// Search Store
export const useSearchStore = create((set) => ({
  flightSearch: {
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    travellers: 1,
    travelClass: 'Economy',
    tripType: 'one-way',
  },
  hotelSearch: {
    city: '',
    checkIn: '',
    checkOut: '',
    rooms: 1,
    guests: 2,
  },
  setFlightSearch: (data) => set((state) => ({
    flightSearch: { ...state.flightSearch, ...data }
  })),
  setHotelSearch: (data) => set((state) => ({
    hotelSearch: { ...state.hotelSearch, ...data }
  })),
}))

// Wishlist Store
export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => set((state) => ({
        items: [...state.items.filter(i => i.id !== item.id), item]
      })),
      removeItem: (id) => set((state) => ({
        items: state.items.filter(i => i.id !== id)
      })),
      isWishlisted: (id) => get().items.some(i => i.id === id),
      clearWishlist: () => set({ items: [] }),
    }),
    { name: 'skyroute-wishlist' }
  )
)

// UI Store
export const useUIStore = create((set) => ({
  isDarkMode: true,
  isMobileMenuOpen: false,
  activeBookingTab: 'flights',
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  setActiveBookingTab: (tab) => set({ activeBookingTab: tab }),
}))

// Booking Store
export const useBookingStore = create(
  persist(
    (set) => ({
      recentSearches: [],
      currentBooking: null,
      bookings: [],
      addRecentSearch: (search) => set((state) => ({
        recentSearches: [search, ...state.recentSearches.slice(0, 4)]
      })),
      setCurrentBooking: (booking) => set({ currentBooking: booking }),
      addBooking: (booking) => set((state) => ({
        bookings: [booking, ...state.bookings]
      })),
    }),
    { name: 'skyroute-bookings' }
  )
)
