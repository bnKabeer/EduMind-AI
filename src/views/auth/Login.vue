<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Header -->
      <div class="text-center">
        <div class="mx-auto w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4">
          <span class="text-white font-bold text-2xl">E</span>
        </div>
        <h2 class="text-3xl font-bold text-gray-900">Sign in to EduMind AI</h2>
        <p class="mt-2 text-gray-600">
          Don't have an account? 
          <router-link to="/register" class="text-primary-600 hover:text-primary-700 font-medium">
            Sign up here
          </router-link>
        </p>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin" class="mt-8 space-y-6">
        <div class="space-y-4">
          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              class="input-field"
              placeholder="Enter your email"
              :disabled="isLoading"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              class="input-field"
              placeholder="Enter your password"
              :disabled="isLoading"
            />
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-3">
          <p class="text-red-600 text-sm">{{ error }}</p>
        </div>

        <!-- Firebase Status -->
        <div v-if="!isFirebaseConfigured" class="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <div class="flex items-start">
            <ExclamationTriangleIcon class="w-5 h-5 text-yellow-400 mt-0.5 mr-2 flex-shrink-0" />
            <div>
              <p class="text-yellow-800 text-sm font-medium">Demo Mode Active</p>
              <p class="text-yellow-700 text-xs mt-1">
                Firebase not configured or offline. Use the demo account for full functionality.
              </p>
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full btn-primary flex items-center justify-center"
        >
          <div v-if="isLoading" class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          {{ isLoading ? 'Signing in...' : 'Sign In' }}
        </button>

        <!-- Demo Account -->
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 class="text-sm font-medium text-blue-800 mb-2">Demo Account</h3>
          <p class="text-xs text-blue-700 mb-3">
            Try EduMind AI without registration. Perfect for testing all features!
          </p>
          <button
            type="button"
            @click="loginWithDemo"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
            :disabled="isLoading"
          >
            <div v-if="isLoading" class="flex items-center justify-center">
              <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Logging in...
            </div>
            <span v-else>Use Demo Account</span>
          </button>
          <p class="text-xs text-blue-600 mt-2">
            Email: demo@edumind.ai • Password: demo123456
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

export default {
  name: 'Login',
  components: {
    ExclamationTriangleIcon
  },
  data() {
    return {
      form: {
        email: '',
        password: ''
      },
      isFirebaseConfigured: true
    }
  },
  computed: {
    isLoading() {
      return this.authStore.isLoading
    },
    error() {
      return this.authStore.error
    }
  },
  created() {
    this.authStore = useAuthStore()
  },
  mounted() {
    this.checkFirebaseConfig()
  },
  methods: {
    async handleLogin() {
      try {
        await this.authStore.login(this.form.email, this.form.password)
      } catch (err) {
        // Error is handled in the store
        console.error('Login failed:', err)
      }
    },

    async loginWithDemo() {
      this.form.email = 'demo@edumind.ai'
      this.form.password = 'demo123456'
      await this.handleLogin()
    },

    checkFirebaseConfig() {
      const requiredEnvVars = [
        'VITE_FIREBASE_API_KEY',
        'VITE_FIREBASE_AUTH_DOMAIN',
        'VITE_FIREBASE_PROJECT_ID'
      ]
      
      this.isFirebaseConfigured = requiredEnvVars.every(varName => {
        const value = import.meta.env[varName]
        return value && value !== 'demo-api-key' && value !== 'your_firebase_api_key'
      })
    }
  }
}
</script>