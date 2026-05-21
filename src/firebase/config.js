import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyCFTQ0iC2H8JrKLKXiEr8-1JxvmFfiTH3s",
  authDomain: "skyroute-54897.firebaseapp.com",
  projectId: "skyroute-54897",
  storageBucket: "skyroute-54897.firebasestorage.app",
  messagingSenderId: "428155581098",
  appId: "1:428155581098:web:db6526bcb055e80cf016d3",
  measurementId: "G-8N9G32YWYT"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
export const googleProvider = new GoogleAuthProvider()

googleProvider.setCustomParameters({
  prompt: 'select_account'
})

export default app
