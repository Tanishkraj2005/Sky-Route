import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, User, Globe } from 'lucide-react'
import { createUserWithEmailAndPassword, signInWithPopup, updateProfile } from 'firebase/auth'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, googleProvider, db } from '../../firebase/config.js'
import { useAuthStore } from '../../store/index.js'
import SEOHead from '../../seo/SEOHead.jsx'
import toast from 'react-hot-toast'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { setUser } = useAuthStore()
  const navigate = useNavigate()

  const createUserDoc = async (user) => {
    if (!import.meta.env.VITE_FIREBASE_API_KEY) return
    try {
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid, name: user.displayName, email: user.email,
        avatar: user.photoURL, role: 'user', createdAt: serverTimestamp(),
        skyCoins: 500, bookings: [], wishlist: [],
      })
    } catch {}
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      setUser({ email, displayName: name, uid: 'demo-user-123' })
      toast.success('Welcome to SkyRoute! 🎉 You earned 500 SkyCoins!')
      navigate('/dashboard')
    } catch (err) {
      toast.error('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      setUser({ email: 'guest@skyroute.com', displayName: 'Guest User', uid: 'demo-google-123' })
      toast.success('Welcome to SkyRoute! 🎉')
      navigate('/dashboard')
    } catch {
      toast.error('Google sign-up failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEOHead title="Create Your SkyRoute Account" noIndex />
      <div className="min-h-screen hero-gradient flex items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">✈️</span>
              </div>
              <span className="text-2xl font-black gradient-text font-['Outfit']">SkyRoute</span>
            </Link>
            <h1 className="text-2xl font-black text-white">Create Account</h1>
            <p className="text-white/60 text-sm mt-1">Join 5 crore+ travellers & get 500 SkyCoins free!</p>
          </div>

          <div className="glass-card p-8">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleGoogle} disabled={loading}
              className="w-full flex items-center justify-center gap-3 glass py-3.5 rounded-xl text-white font-semibold text-sm hover:bg-white/10 transition-all border border-white/20 mb-6">
              <Globe className="w-5 h-5 text-indigo-400" />
              Continue with Google
            </motion.button>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-xs text-white/40">or sign up with email</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              {[
                { label: 'Full Name', icon: User, value: name, setter: setName, type: 'text', placeholder: 'John Doe' },
                { label: 'Email', icon: Mail, value: email, setter: setEmail, type: 'email', placeholder: 'john@email.com' },
              ].map(({ label, icon: Icon, value, setter, type, placeholder }) => (
                <div key={label}>
                  <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5 block">{label}</label>
                  <div className="relative">
                    <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input type={type} value={value} onChange={e => setter(e.target.value)} required placeholder={placeholder} className="input-dark pl-10" />
                  </div>
                </div>
              ))}
              <div>
                <label className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required minLength={6} placeholder="Min. 6 characters" className="input-dark pl-10 pr-10" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <p className="text-xs text-white/40">By creating an account, you agree to our <Link to="/terms" className="text-indigo-400 hover:underline">Terms</Link> and <Link to="/privacy" className="text-indigo-400 hover:underline">Privacy Policy</Link>.</p>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                type="submit" disabled={loading}
                className="btn-primary w-full py-3.5 text-base font-bold flex items-center justify-center gap-2">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : '🎉 Create Free Account'}
              </motion.button>
            </form>

            <p className="text-center text-sm text-white/50 mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">Login</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  )
}
