<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Header -->
      <div class="text-center">
        <div class="mx-auto w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4">
          <span class="text-white font-bold text-2xl">E</span>
        </div>
        <h2 class="text-3xl font-bold text-gray-900">Create your account</h2>
        <p class="mt-2 text-gray-600">
          Already have an account? 
          <router-link to="/login" class="text-primary-600 hover:text-primary-700 font-medium">
            Sign in here
          </router-link>
        </p>
      </div>

      <!-- Registration Form -->
      <form @submit.prevent="handleRegister" class="mt-8 space-y-6">
        <div class="space-y-4">
          <!-- Full Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              v-model="form.displayName"
              type="text"
              required
              class="input-field"
              placeholder="Enter your full name"
              :disabled="isLoading"
            />
          </div>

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
              minlength="6"
              class="input-field"
              placeholder="Create a password (min. 6 characters)"
              :disabled="isLoading"
            />
          </div>

          <!-- Confirm Password -->
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              type="password"
              required
              class="input-field"
              placeholder="Confirm your password"
              :disabled="isLoading"
            />
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-3">
          <p class="text-red-600 text-sm">{{ error }}</p>
        </div>

        <!-- Validation Error -->
        <div v-if="validationError" class="bg-red-50 border border-red-200 rounded-lg p-3">
          <p class="text-red-600 text-sm">{{ validationError }}</p>
        </div>

        <!-- Firebase Status -->
        <div v-if="!isFirebaseConfigured" class="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <div class="flex items-start">
            <ExclamationTriangleIcon class="w-5 h-5 text-yellow-400 mt-0.5 mr-2 flex-shrink-0" />
            <div>
              <p class="text-yellow-800 text-sm font-medium">Demo Mode Active</p>
              <p class="text-yellow-700 text-xs mt-1">
                Firebase not configured. Registration disabled. Use demo account: demo@edumind.ai / demo123456
              </p>
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isLoading || !isFormValid || !isFirebaseConfigured"
          class="w-full btn-primary flex items-center justify-center disabled:opacity-50"
        >
          <div v-if="isLoading" class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          {{ isLoading ? 'Creating account...' : 'Create Account' }}
        </button>

        <!-- Terms -->
        <p class="text-xs text-gray-500 text-center">
          By creating an account, you agree to our Terms of Service and Privacy Policy.
        </p>
      </form>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

export default {
  name: 'Register',
  components: {
    ExclamationTriangleIcon
  },
  data() {
    return {
      form: {
        displayName: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      validationError: '',
      isFirebaseConfigured: true
    }
  },
  computed: {
    isLoading() {
      return this.authStore.isLoading
    },
    error() {
      return this.authStore.error
    },
    isFormValid() {
      return this.form.displayName && 
             this.form.email && 
             this.form.password.length >= 6 && 
             this.form.password === this.form.confirmPassword
    }
  },
  created() {
    this.authStore = useAuthStore()
  },
  mounted() {
    this.checkFirebaseConfig()
  },
  methods: {
    async handleRegister() {
      this.validationError = ''
      
      // Validate passwords match
      if (this.form.password !== this.form.confirmPassword) {
        this.validationError = 'Passwords do not match'
        return
      }

      // Validate password length
      if (this.form.password.length < 6) {
        this.validationError = 'Password must be at least 6 characters long'
        return
      }

      try {
        await this.authStore.register(
          this.form.email, 
          this.form.password, 
          this.form.displayName
        )
      } catch (err) {
        // Error is handled in the store
        console.error('Registration failed:', err)
      }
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