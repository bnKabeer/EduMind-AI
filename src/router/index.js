import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Import views
import Home from '@/views/Home.vue'
import Login from '@/views/auth/Login.vue'
import Register from '@/views/auth/Register.vue'
import Dashboard from '@/views/Dashboard.vue'
import Quiz from '@/views/Quiz.vue'
import StudyAssistant from '@/views/StudyAssistant.vue'
import Progress from '@/views/Progress.vue'
import Profile from '@/views/Profile.vue'
import DebugTest from '@/views/DebugTest.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: { requiresAuth: false }
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'register',
    component: Register,
    meta: { requiresAuth: false }
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/quiz/:subject?',
    name: 'quiz',
    component: Quiz,
    meta: { requiresAuth: true }
  },
  {
    path: '/assistant',
    name: 'assistant',
    component: StudyAssistant,
    meta: { requiresAuth: true }
  },
  {
    path: '/progress',
    name: 'progress',
    component: Progress,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/debug',
    name: 'debug',
    component: DebugTest,
    meta: { requiresAuth: false }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard for authentication
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Wait for auth to initialize if it's still loading
  if (authStore.isLoading) {
    // Simple timeout-based wait for auth initialization
    let attempts = 0
    while (authStore.isLoading && attempts < 50) {
      await new Promise(resolve => setTimeout(resolve, 100))
      attempts++
    }
  }
  
  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    console.log('🔒 Route requires auth, redirecting to login')
    next('/login')
  } else if ((to.name === 'login' || to.name === 'register') && authStore.isAuthenticated) {
    console.log('✅ User already authenticated, redirecting to dashboard')
    next('/dashboard')
  } else {
    console.log('✅ Navigation allowed to:', to.name)
    next()
  }
})

export default router