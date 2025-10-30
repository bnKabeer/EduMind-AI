<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="space-y-6">
      <!-- Profile Header -->
      <div class="card">
        <div class="flex items-center space-x-6">
          <div class="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
            <span class="text-2xl font-bold text-primary-600">{{ userInitials }}</span>
          </div>
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ userProfile.displayName }}</h1>
            <p class="text-gray-600">{{ userProfile.email }}</p>
            <p class="text-sm text-gray-500">Member since {{ formatDate(userProfile.createdAt) }}</p>
          </div>
        </div>
      </div>

      <!-- Profile Settings -->
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">Profile Settings</h2>
        
        <form @submit.prevent="updateProfile" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Display Name -->
            <div>
              <label for="displayName" class="block text-sm font-medium text-gray-700 mb-1">
                Display Name
              </label>
              <input
                id="displayName"
                v-model="form.displayName"
                type="text"
                class="input-field"
                :disabled="isLoading"
              />
            </div>

            <!-- Email (Read-only) -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                id="email"
                :value="userProfile.email"
                type="email"
                class="input-field bg-gray-50"
                disabled
              />
              <p class="text-xs text-gray-500 mt-1">Email cannot be changed</p>
            </div>
          </div>

          <!-- Learning Preferences -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">
              Learning Level
            </label>
            <div class="grid grid-cols-3 gap-3">
              <label v-for="level in learningLevels" :key="level.value" class="relative">
                <input
                  v-model="form.level"
                  :value="level.value"
                  type="radio"
                  class="sr-only"
                />
                <div class="p-4 border-2 rounded-lg cursor-pointer transition-colors"
                     :class="form.level === level.value ? 'border-primary-600 bg-primary-50' : 'border-gray-300 hover:border-gray-400'">
                  <div class="text-center">
                    <div class="font-medium text-gray-900">{{ level.label }}</div>
                    <div class="text-sm text-gray-600 mt-1">{{ level.description }}</div>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <!-- Subjects of Interest -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">
              Subjects of Interest
            </label>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
              <label v-for="subject in availableSubjects" :key="subject.id" class="relative">
                <input
                  v-model="form.subjects"
                  :value="subject.id"
                  type="checkbox"
                  class="sr-only"
                />
                <div class="p-3 border-2 rounded-lg cursor-pointer transition-colors"
                     :class="form.subjects.includes(subject.id) ? 'border-primary-600 bg-primary-50' : 'border-gray-300 hover:border-gray-400'">
                  <div class="flex items-center space-x-2">
                    <component :is="subject.icon" class="w-5 h-5" :class="form.subjects.includes(subject.id) ? 'text-primary-600' : 'text-gray-500'" />
                    <span class="font-medium text-gray-900">{{ subject.name }}</span>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <!-- Study Goals -->
          <div>
            <label for="studyGoal" class="block text-sm font-medium text-gray-700 mb-1">
              Weekly Study Goal (hours)
            </label>
            <select
              id="studyGoal"
              v-model="form.studyGoal"
              class="input-field"
            >
              <option value="5">5 hours per week</option>
              <option value="10">10 hours per week</option>
              <option value="15">15 hours per week</option>
              <option value="20">20 hours per week</option>
              <option value="25">25+ hours per week</option>
            </select>
          </div>

          <!-- Error Message -->
          <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-3">
            <p class="text-red-600 text-sm">{{ error }}</p>
          </div>

          <!-- Success Message -->
          <div v-if="successMessage" class="bg-green-50 border border-green-200 rounded-lg p-3">
            <p class="text-green-600 text-sm">{{ successMessage }}</p>
          </div>

          <!-- Submit Button -->
          <div class="flex justify-end">
            <button
              type="submit"
              :disabled="isLoading"
              class="btn-primary flex items-center"
            >
              <div v-if="isLoading" class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              {{ isLoading ? 'Saving...' : 'Save Changes' }}
            </button>
          </div>
        </form>
      </div>

      <!-- Notifications Settings -->
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">Notification Preferences</h2>
        
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="font-medium text-gray-900">Study Reminders</h3>
              <p class="text-sm text-gray-600">Get reminded to study at your preferred times</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="notifications.studyReminders" type="checkbox" class="sr-only peer">
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>

          <div class="flex items-center justify-between">
            <div>
              <h3 class="font-medium text-gray-900">Quiz Results</h3>
              <p class="text-sm text-gray-600">Receive notifications about quiz scores and recommendations</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="notifications.quizResults" type="checkbox" class="sr-only peer">
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>

          <div class="flex items-center justify-between">
            <div>
              <h3 class="font-medium text-gray-900">Achievement Badges</h3>
              <p class="text-sm text-gray-600">Get notified when you earn new achievements</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="notifications.achievements" type="checkbox" class="sr-only peer">
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
        </div>
      </div>

      <!-- Account Actions -->
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">Account Actions</h2>
        
        <div class="space-y-4">
          <button class="w-full sm:w-auto btn-secondary">
            Export Learning Data
          </button>
          
          <button class="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { 
  CalculatorIcon, 
  BeakerIcon, 
  AcademicCapIcon,
  GlobeAltIcon,
  BookOpenIcon,
  LanguageIcon
} from '@heroicons/vue/24/outline'

const authStore = useAuthStore()

const form = ref({
  displayName: '',
  level: 'beginner',
  subjects: [],
  studyGoal: '10'
})

const notifications = ref({
  studyReminders: true,
  quizResults: true,
  achievements: true
})

const isLoading = ref(false)
const error = ref('')
const successMessage = ref('')

const userProfile = computed(() => authStore.userProfile || {})
const userInitials = computed(() => {
  const name = userProfile.value.displayName || 'U'
  return name.charAt(0).toUpperCase()
})

const learningLevels = [
  {
    value: 'beginner',
    label: 'Beginner',
    description: 'Just starting out'
  },
  {
    value: 'intermediate',
    label: 'Intermediate',
    description: 'Some experience'
  },
  {
    value: 'advanced',
    label: 'Advanced',
    description: 'Experienced learner'
  }
]

const availableSubjects = [
  { id: 'math', name: 'Mathematics', icon: CalculatorIcon },
  { id: 'physics', name: 'Physics', icon: AcademicCapIcon },
  { id: 'chemistry', name: 'Chemistry', icon: BeakerIcon },
  { id: 'biology', name: 'Biology', icon: BookOpenIcon },
  { id: 'history', name: 'History', icon: GlobeAltIcon },
  { id: 'languages', name: 'Languages', icon: LanguageIcon }
]

const updateProfile = async () => {
  try {
    isLoading.value = true
    error.value = ''
    successMessage.value = ''

    await authStore.updateUserProfile({
      displayName: form.value.displayName,
      level: form.value.level,
      subjects: form.value.subjects,
      studyGoal: parseInt(form.value.studyGoal),
      notifications: notifications.value,
      updatedAt: new Date()
    })

    successMessage.value = 'Profile updated successfully!'
    
    // Clear success message after 3 seconds
    setTimeout(() => {
      successMessage.value = ''
    }, 3000)

  } catch (err) {
    error.value = 'Failed to update profile. Please try again.'
  } finally {
    isLoading.value = false
  }
}

const formatDate = (date) => {
  if (!date) return 'Unknown'
  
  if (date.toDate) {
    // Firestore timestamp
    return date.toDate().toLocaleDateString()
  }
  
  return new Date(date).toLocaleDateString()
}

onMounted(() => {
  // Initialize form with current user data
  if (userProfile.value) {
    form.value = {
      displayName: userProfile.value.displayName || '',
      level: userProfile.value.level || 'beginner',
      subjects: userProfile.value.subjects || [],
      studyGoal: userProfile.value.studyGoal?.toString() || '10'
    }
    
    if (userProfile.value.notifications) {
      notifications.value = { ...userProfile.value.notifications }
    }
  }
})
</script>