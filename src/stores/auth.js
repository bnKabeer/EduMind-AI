import { defineStore } from 'pinia'
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '@/firebase/config'
import router from '@/router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    userProfile: null,
    isLoading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    userId: (state) => state.user?.uid
  },

  actions: {

    initializeAuth() {
      return new Promise((resolve) => {
        this.isLoading = true
        
        // Check if Firebase is configured
        if (!this.isFirebaseConfigured()) {
          console.log('🎭 Firebase not configured, skipping auth initialization')
          this.isLoading = false
          resolve(null)
          return
        }
        
        try {
          const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            console.log('🔥 Auth state changed:', firebaseUser ? 'User logged in' : 'User logged out')
            
            if (firebaseUser) {
              this.user = firebaseUser
              await this.loadUserProfile()
              console.log('✅ User profile loaded')
            } else {
              this.user = null
              this.userProfile = null
              console.log('❌ User logged out')
            }
            
            this.isLoading = false
            resolve(firebaseUser)
          })
          
          // Store unsubscribe function for cleanup
          window.authUnsubscribe = unsubscribe
          
          // Timeout fallback in case Firebase doesn't respond
          setTimeout(() => {
            if (this.isLoading) {
              console.log('⏰ Auth initialization timeout, continuing in demo mode')
              this.isLoading = false
              resolve(null)
            }
          }, 5000)
          
        } catch (error) {
          console.error('❌ Firebase auth initialization failed:', error)
          this.isLoading = false
          resolve(null)
        }
      })
    },

    async login(email, password) {
      try {
        this.isLoading = true
        this.error = null
        
        // Check for demo account first
        if (email === 'demo@edumind.ai' && password === 'demo123456') {
          console.log('🎭 Using demo account')
          await this.loginWithDemoAccount()
          router.push('/dashboard')
          return
        }
        
        // Check if Firebase is configured
        if (!this.isFirebaseConfigured()) {
          throw new Error('Firebase not configured. Use demo account: demo@edumind.ai / demo123456')
        }
        
        try {
          const result = await signInWithEmailAndPassword(auth, email, password)
          this.user = result.user
          await this.loadUserProfile()
          router.push('/dashboard')
        } catch (firebaseError) {
          // If Firebase is offline, suggest demo account
          if (firebaseError.code === 'unavailable' || firebaseError.message.includes('offline')) {
            throw new Error('Firebase is offline. Please use demo account: demo@edumind.ai / demo123456')
          }
          throw firebaseError
        }
        
      } catch (err) {
        console.error('Login error:', err)
        this.error = this.getReadableError(err.message || err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async register(email, password, displayName) {
      try {
        this.isLoading = true
        this.error = null
        
        // Check if Firebase is configured
        if (!this.isFirebaseConfigured()) {
          throw new Error('Firebase not configured. Use demo account: demo@edumind.ai / demo123456')
        }
        
        const result = await createUserWithEmailAndPassword(auth, email, password)
        
        // Update profile with display name
        await updateProfile(result.user, { displayName })
        
        // Create user profile in Firestore
        await this.createUserProfile(result.user.uid, {
          email,
          displayName,
          createdAt: new Date(),
          subjects: [],
          level: 'beginner'
        })
        
        this.user = result.user
        await this.loadUserProfile()
        
        router.push('/dashboard')
      } catch (err) {
        console.error('Registration error:', err)
        this.error = this.getReadableError(err.message || err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async logout() {
      try {
        await signOut(auth)
        this.user = null
        this.userProfile = null
        router.push('/')
      } catch (err) {
        this.error = err.message
        throw err
      }
    },

    async createUserProfile(uid, profileData) {
      const userRef = doc(db, 'users', uid)
      await setDoc(userRef, profileData)
    },

    async loadUserProfile() {
      if (!this.user) return
      
      // Skip Firestore for demo user
      if (this.user.uid === 'demo-user') {
        console.log('📝 Demo user profile already set')
        return
      }
      
      try {
        const userRef = doc(db, 'users', this.user.uid)
        const userSnap = await getDoc(userRef)
        
        if (userSnap.exists()) {
          this.userProfile = userSnap.data()
        }
      } catch (err) {
        console.error('Error loading user profile:', err)
        
        // If Firebase is offline, create a basic profile
        if (err.code === 'unavailable' || err.message.includes('offline')) {
          console.log('🔄 Firebase offline, creating basic profile')
          this.userProfile = {
            email: this.user.email,
            displayName: this.user.displayName || 'Student',
            level: 'intermediate',
            subjects: [],
            studyGoal: 10,
            createdAt: new Date()
          }
        }
      }
    },

    async updateUserProfile(updates) {
      if (!this.user) return
      
      try {
        if (this.user.uid === 'demo-user') {
          // Demo mode - just update local state
          this.userProfile = { ...this.userProfile, ...updates }
          console.log('📝 Demo profile updated locally')
          return
        }
        
        const userRef = doc(db, 'users', this.user.uid)
        await setDoc(userRef, updates, { merge: true })
        this.userProfile = { ...this.userProfile, ...updates }
      } catch (err) {
        this.error = err.message
        throw err
      }
    },

    // Demo account login
    async loginWithDemoAccount() {
      this.user = {
        uid: 'demo-user',
        email: 'demo@edumind.ai',
        displayName: 'Demo Student'
      }
      
      this.userProfile = {
        email: 'demo@edumind.ai',
        displayName: 'Demo Student',
        level: 'intermediate',
        subjects: ['mathematics', 'physics', 'chemistry'],
        studyGoal: 15,
        createdAt: new Date('2024-01-01'),
        notifications: {
          studyReminders: true,
          quizResults: true,
          achievements: true
        }
      }
      
      console.log('✅ Demo account logged in')
    },

    // Check if Firebase is properly configured
    isFirebaseConfigured() {
      const requiredEnvVars = [
        'VITE_FIREBASE_API_KEY',
        'VITE_FIREBASE_AUTH_DOMAIN',
        'VITE_FIREBASE_PROJECT_ID'
      ]
      
      return requiredEnvVars.every(varName => {
        const value = import.meta.env[varName]
        return value && value !== 'demo-api-key' && value !== 'your_firebase_api_key'
      })
    },

    // Convert Firebase errors to readable messages
    getReadableError(errorMessage) {
      if (errorMessage.includes('auth/user-not-found')) {
        return 'No account found with this email address.'
      }
      if (errorMessage.includes('auth/wrong-password')) {
        return 'Incorrect password. Please try again.'
      }
      if (errorMessage.includes('auth/email-already-in-use')) {
        return 'An account with this email already exists.'
      }
      if (errorMessage.includes('auth/weak-password')) {
        return 'Password should be at least 6 characters long.'
      }
      if (errorMessage.includes('auth/invalid-email')) {
        return 'Please enter a valid email address.'
      }
      if (errorMessage.includes('Firebase not configured')) {
        return errorMessage
      }
      if (errorMessage.includes('offline') || errorMessage.includes('unavailable')) {
        return 'Firebase is currently offline. Please use the demo account: demo@edumind.ai / demo123456'
      }
      if (errorMessage.includes('network-request-failed')) {
        return 'Network error. Please check your internet connection or use the demo account.'
      }
      
      return errorMessage || 'An unexpected error occurred. Please try again.'
    }
  }
})