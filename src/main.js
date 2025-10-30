import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './style.css'

// Initialize Firebase
import './firebase/config'

// Import auth store
import { useAuthStore } from './stores/auth'

// Configuration checks
import { checkFirebaseConfig, checkOpenAIConfig } from './services/firebase-setup'

// Check configurations on startup
console.log('🚀 Starting EduMind AI...')
const firebaseConfigured = checkFirebaseConfig()
const openaiConfigured = checkOpenAIConfig()

if (firebaseConfigured) {
  console.log('✅ Firebase configured correctly')
} else {
  console.log('⚠️ Firebase running in demo mode')
}

if (openaiConfigured) {
  console.log('✅ OpenAI API configured correctly')
} else {
  console.log('⚠️ OpenAI running in demo mode')
}

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Mount the app
app.mount('#app')

// Initialize auth after mounting with better error handling
setTimeout(() => {
  try {
    const authStore = useAuthStore()
    console.log('🔄 Initializing authentication...')
    
    authStore.initializeAuth().then((user) => {
      if (user) {
        console.log('🚀 Auth initialized with user:', user.email)
      } else {
        console.log('🎭 Auth initialized in demo mode')
      }
    }).catch((error) => {
      console.error('❌ Auth initialization failed:', error)
      console.log('🎭 Continuing in demo mode')
    })
  } catch (error) {
    console.error('❌ Failed to get auth store:', error)
    console.log('🎭 App running without authentication')
  }
}, 100)