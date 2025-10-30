<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <!-- Navigation -->
    <Navbar v-if="!isAuthPage" />
    
    <!-- Main Content -->
    <main :class="{ 'pt-16': !isAuthPage }">
      <!-- AI Status Banner -->
      <AIStatusBanner v-if="!isAuthPage && isAuthenticated" />
      
      <router-view />
    </main>
    
    <!-- Loading Overlay -->
    <LoadingOverlay v-if="isLoading" />
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import Navbar from '@/components/layout/Navbar.vue'
import LoadingOverlay from '@/components/ui/LoadingOverlay.vue'
import AIStatusBanner from '@/components/ui/AIStatusBanner.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    LoadingOverlay,
    AIStatusBanner
  },
  computed: {
    // Check if current page is auth-related
    isAuthPage() {
      return ['login', 'register'].includes(this.$route.name)
    },
    isLoading() {
      return this.authStore.isLoading
    },
    isAuthenticated() {
      return this.authStore.isAuthenticated
    }
  },
  created() {
    this.authStore = useAuthStore()
  },
  mounted() {
    console.log('📱 App mounted, auth store available:', !!this.authStore)
    
    // Initialize auth if not already done
    if (this.authStore && !this.authStore.user) {
      this.authStore.initializeAuth().then(() => {
        console.log('✅ Auth initialized in App.vue')
      }).catch(error => {
        console.error('❌ Auth initialization failed in App.vue:', error)
      })
    }
  }
}
</script>