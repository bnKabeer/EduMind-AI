<template>
  <nav class="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <!-- Logo and Brand -->
        <div class="flex items-center">
          <router-link to="/dashboard" class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">E</span>
            </div>
            <span class="text-xl font-bold text-gray-900">EduMind AI</span>
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link 
            to="/dashboard" 
            class="nav-link"
            :class="{ 'text-primary-600': $route.name === 'dashboard' }"
          >
            Dashboard
          </router-link>
          <router-link 
            to="/quiz" 
            class="nav-link"
            :class="{ 'text-primary-600': $route.name === 'quiz' }"
          >
            Quiz
          </router-link>
          <router-link 
            to="/assistant" 
            class="nav-link"
            :class="{ 'text-primary-600': $route.name === 'assistant' }"
          >
            AI Assistant
          </router-link>
          <router-link 
            to="/progress" 
            class="nav-link"
            :class="{ 'text-primary-600': $route.name === 'progress' }"
          >
            Progress
          </router-link>
        </div>

        <!-- User Menu -->
        <div class="flex items-center space-x-4">
          <!-- Notifications -->
          <button class="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <BellIcon class="w-5 h-5" />
          </button>

          <!-- Profile Dropdown -->
          <div class="relative" ref="profileDropdown" >
            <button 
              @click="showProfileMenu = !showProfileMenu"
              class="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <span class="text-primary-600 font-medium text-sm">
                  {{ userInitials }}
                </span>
              </div>
              <ChevronDownIcon class="w-4 h-4 text-gray-500" />
            </button>

            <!-- Dropdown Menu -->
            <div 
              v-show="showProfileMenu"
              class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50"
            >
              <router-link 
                to="/profile" 
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                @click="showProfileMenu = false"
              >
                Profile Settings
              </router-link>
              <hr class="my-1">
              <button 
                @click="handleLogout"
                class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center">
          <button 
            @click="showMobileMenu = !showMobileMenu"
            class="p-2 text-gray-400 hover:text-gray-600"
          >
            <Bars3Icon v-if="!showMobileMenu" class="w-6 h-6" />
            <XMarkIcon v-else class="w-6 h-6" />
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-show="showMobileMenu" class="md:hidden py-4 border-t border-gray-200">
        <div class="space-y-2">
          <router-link 
            to="/dashboard" 
            class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            @click="showMobileMenu = false"
          >
            Dashboard
          </router-link>
          <router-link 
            to="/quiz" 
            class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            @click="showMobileMenu = false"
          >
            Quiz
          </router-link>
          <router-link 
            to="/assistant" 
            class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            @click="showMobileMenu = false"
          >
            AI Assistant
          </router-link>
          <router-link 
            to="/progress" 
            class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            @click="showMobileMenu = false"
          >
            Progress
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { 
  BellIcon, 
  ChevronDownIcon, 
  Bars3Icon, 
  XMarkIcon 
} from '@heroicons/vue/24/outline'

const authStore = useAuthStore()

const showProfileMenu = ref(false)
const showMobileMenu = ref(false)
const profileDropdown = ref(null)

const userInitials = computed(() => {
  const name = authStore.userProfile?.displayName || authStore.user?.email || 'U'
  return name.charAt(0).toUpperCase()
})

const handleLogout = async () => {
  showProfileMenu.value = false
  await authStore.logout()
}

// Close dropdown when clicking outside
const handleClickOutside = (event) => {
  if (profileDropdown.value && !profileDropdown.value.contains(event.target)) {
    showProfileMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.nav-link {
  @apply text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200;
}
</style>