import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

const enableFirebase = false

let firebaseAuth = null

async function initFirebaseIfEnabled() {
  if (!enableFirebase) return null
  const { initializeApp } = await import('firebase/app')
  const { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile } = await import('firebase/auth')
  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  }
  const app = initializeApp(firebaseConfig)
  const auth = getAuth(app)
  firebaseAuth = { auth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile }
  return firebaseAuth
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let unsub = () => {}
    (async () => {
      const fb = await initFirebaseIfEnabled()
      if (fb) {
        unsub = fb.onAuthStateChanged(fb.auth, (u) => {
          setUser(u ? { uid: u.uid, email: u.email, displayName: u.displayName } : null)
          setLoading(false)
        })
      } else {
        // Fallback: localStorage based mock auth for development
        const raw = localStorage.getItem('user')
        setUser(raw ? JSON.parse(raw) : null)
        setLoading(false)
      }
    })()
    return () => unsub && unsub()
  }, [])

  const login = async (email, password) => {
    if (firebaseAuth) {
      const { signInWithEmailAndPassword } = firebaseAuth
      const cred = await signInWithEmailAndPassword(firebaseAuth.auth, email, password)
      setUser({ uid: cred.user.uid, email: cred.user.email, displayName: cred.user.displayName })
      return
    }
    // mock: accept anything non-empty
    const fake = { uid: 'local-uid', email }
    localStorage.setItem('user', JSON.stringify(fake))
    setUser(fake)
  }

  const signup = async (name, email, password) => {
    if (firebaseAuth) {
      const { createUserWithEmailAndPassword, updateProfile } = firebaseAuth
      const cred = await createUserWithEmailAndPassword(firebaseAuth.auth, email, password)
      await updateProfile(cred.user, { displayName: name })
      setUser({ uid: cred.user.uid, email: cred.user.email, displayName: name })
      return
    }
    const fake = { uid: 'local-uid', email, displayName: name }
    localStorage.setItem('user', JSON.stringify(fake))
    setUser(fake)
  }

  const logout = async () => {
    if (firebaseAuth) {
      const { signOut } = firebaseAuth
      await signOut(firebaseAuth.auth)
    }
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)