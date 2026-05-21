import { useEffect } from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import { useUIStore } from './store/index.js'

export default function App() {
  const { isDarkMode } = useUIStore()

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      document.body.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.body.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <>
      <ScrollToTop />
      <AppRoutes />
    </>
  )
}
