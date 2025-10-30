<template>
  <div v-if="showBanner" class="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-400 p-4 mb-6">
    <div class="flex items-start">
      <div class="flex-shrink-0">
        <component :is="statusIcon" class="h-5 w-5" :class="statusIconColor" />
      </div>
      <div class="ml-3 flex-1">
        <h3 class="text-sm font-medium" :class="statusTextColor">
          {{ statusTitle }}
        </h3>
        <div class="mt-1 text-sm" :class="statusDescriptionColor">
          <p>{{ statusDescription }}</p>
          <div v-if="showSetupLink" class="mt-2">
            <a href="#" @click="showSetupInstructions" class="font-medium text-blue-600 hover:text-blue-500">
              Set up OpenAI API →
            </a>
          </div>
        </div>
      </div>
      <div class="flex-shrink-0 ml-4">
        <button @click="dismissBanner" class="text-gray-400 hover:text-gray-600">
          <XMarkIcon class="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  XMarkIcon 
} from '@heroicons/vue/24/outline'

const showBanner = ref(true)
const openaiConfigured = ref(false)

const statusIcon = computed(() => {
  return openaiConfigured.value ? CheckCircleIcon : ExclamationTriangleIcon
})

const statusIconColor = computed(() => {
  return openaiConfigured.value ? 'text-green-400' : 'text-yellow-400'
})

const statusTextColor = computed(() => {
  return openaiConfigured.value ? 'text-green-800' : 'text-yellow-800'
})

const statusDescriptionColor = computed(() => {
  return openaiConfigured.value ? 'text-green-700' : 'text-yellow-700'
})

const statusTitle = computed(() => {
  return openaiConfigured.value 
    ? 'AI Features Active' 
    : 'AI Features Available'
})

const statusDescription = computed(() => {
  const firebaseConfigured = checkFirebaseConfig()
  
  if (openaiConfigured.value && firebaseConfigured) {
    return 'All systems operational! You have full access to AI features and user accounts.'
  } else if (openaiConfigured.value && !firebaseConfigured) {
    return 'OpenAI configured, but Firebase is offline. Use demo account for full functionality.'
  } else if (!openaiConfigured.value && firebaseConfigured) {
    return 'Firebase connected! Add OpenAI API key for AI-generated content.'
  } else {
    return 'Running in demo mode. Firebase offline and OpenAI not configured. Use demo account: demo@edumind.ai'
  }
})

const showSetupLink = computed(() => !openaiConfigured.value)

const checkOpenAIConfig = () => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY
  openaiConfigured.value = apiKey && apiKey !== 'your-openai-api-key-here'
}

const checkFirebaseConfig = () => {
  const requiredEnvVars = [
    'VITE_FIREBASE_API_KEY',
    'VITE_FIREBASE_AUTH_DOMAIN',
    'VITE_FIREBASE_PROJECT_ID'
  ]
  
  return requiredEnvVars.every(varName => {
    const value = import.meta.env[varName]
    return value && value !== 'demo-api-key' && value !== 'your_firebase_api_key'
  })
}

const dismissBanner = () => {
  showBanner.value = false
  localStorage.setItem('aiStatusBannerDismissed', 'true')
}

const showSetupInstructions = () => {
  alert(`To enable AI features:

1. Get an OpenAI API key from https://platform.openai.com/api-keys
2. Add it to your .env file: VITE_OPENAI_API_KEY=sk-your-key-here
3. Restart the development server

With AI enabled, you'll get:
• Unlimited AI-generated quiz questions
• Personalized difficulty adaptation
• Intelligent tutoring responses
• Custom study recommendations`)
}

onMounted(() => {
  checkOpenAIConfig()
  
  // Check if banner was previously dismissed
  const dismissed = localStorage.getItem('aiStatusBannerDismissed')
  if (dismissed === 'true') {
    showBanner.value = false
  }
})
</script>