<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="card">
      <h1 class="text-2xl font-bold text-gray-900 mb-4">Debug Test Page</h1>
      
      <div class="space-y-4">
        <div>
          <h2 class="text-lg font-semibold">Authentication Status:</h2>
          <p>Is Authenticated: {{ isAuthenticated }}</p>
          <p>Is Loading: {{ isLoading }}</p>
          <p>User: {{ user ? user.email : 'None' }}</p>
        </div>
        
        <div>
          <h2 class="text-lg font-semibold">Route Info:</h2>
          <p>Current Route: {{ $route.name }}</p>
          <p>Route Path: {{ $route.path }}</p>
        </div>
        
        <div>
          <h2 class="text-lg font-semibold">Test Navigation:</h2>
          <div class="space-x-4">
            <button @click="goToLogin" class="btn-primary">Go to Login</button>
            <button @click="goToDashboard" class="btn-secondary">Go to Dashboard</button>
            <button @click="goToQuiz" class="btn-secondary">Go to Quiz</button>
          </div>
        </div>
        
        <div>
          <h2 class="text-lg font-semibold">Quiz Service Test:</h2>
          <button @click="testQuizService" class="btn-secondary">Test Quiz Service</button>
          <button @click="testQuizGeneration" class="btn-secondary ml-2">Test Quiz Generation</button>
          <p v-if="quizServiceResult">Result: {{ quizServiceResult }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import quizService from '@/services/quizService'

export default {
  name: 'DebugTest',
  data() {
    return {
      quizServiceResult: null
    }
  },
  computed: {
    isAuthenticated() {
      return this.authStore?.isAuthenticated || false
    },
    isLoading() {
      return this.authStore?.isLoading || false
    },
    user() {
      return this.authStore?.user || null
    }
  },
  created() {
    this.authStore = useAuthStore()
    console.log('Debug component created, auth store:', this.authStore)
  },
  methods: {
    goToLogin() {
      this.$router.push('/login')
    },
    goToDashboard() {
      this.$router.push('/dashboard')
    },
    goToQuiz() {
      this.$router.push('/quiz')
    },
    async testQuizService() {
      try {
        const subjects = await quizService.getSubjects()
        this.quizServiceResult = `Loaded ${subjects.length} subjects: ${subjects.map(s => s.name).join(', ')}`
        console.log('Quiz service test result:', subjects)
      } catch (error) {
        this.quizServiceResult = `Error: ${error.message}`
        console.error('Quiz service test error:', error)
      }
    },
    async testQuizGeneration() {
      try {
        const subjects = await quizService.getSubjects()
        if (subjects.length > 0) {
          const quiz = await quizService.generateQuiz(subjects[0].id, 3, 'mixed')
          this.quizServiceResult = `Generated quiz with ${quiz.questions.length} questions for ${quiz.subject}`
          console.log('Quiz generation test result:', quiz)
        } else {
          this.quizServiceResult = 'No subjects available for quiz generation'
        }
      } catch (error) {
        this.quizServiceResult = `Quiz generation error: ${error.message}`
        console.error('Quiz generation test error:', error)
      }
    }
  }
}
</script>