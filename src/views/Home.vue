<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100">
    <!-- Hero Section -->
    <div class="relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="text-center">
          <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Learn Smarter with
            <span class="text-primary-600">AI-Powered</span>
            Education
          </h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Personalized quizzes, intelligent recommendations, and AI tutoring 
            to accelerate your learning journey. Discover your weaknesses and 
            turn them into strengths.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link 
              to="/register" 
              class="btn-primary text-lg px-8 py-3 inline-block"
            >
              Get Started Free
            </router-link>
            <router-link 
              to="/login" 
              class="btn-secondary text-lg px-8 py-3 inline-block"
            >
              Sign In
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            Why Choose EduMind AI?
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Our AI-powered platform adapts to your learning style and helps you 
            achieve better results faster.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="text-center p-6">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AcademicCapIcon class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Smart Assessments
            </h3>
            <p class="text-gray-600">
              AI-generated quizzes that adapt to your knowledge level and 
              identify areas for improvement.
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="text-center p-6">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <LightBulbIcon class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Personalized Learning
            </h3>
            <p class="text-gray-600">
              Get customized study recommendations based on your performance 
              and learning patterns.
            </p>
          </div>

          <!-- Feature 3 -->
          <div class="text-center p-6">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ChatBubbleLeftRightIcon class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              AI Tutor
            </h3>
            <p class="text-gray-600">
              24/7 AI assistant to answer questions, explain concepts, and 
              provide instant feedback.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="py-20 bg-primary-600">
      <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-white mb-4">
          Ready to Transform Your Learning?
        </h2>
        <p class="text-xl text-primary-100 mb-8">
          Join thousands of students who are already learning smarter with EduMind AI.
        </p>
        <router-link 
          to="/register" 
          class="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-block"
        >
          Start Learning Today
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  AcademicCapIcon, 
  LightBulbIcon, 
  ChatBubbleLeftRightIcon 
} from '@heroicons/vue/24/outline'
</script>