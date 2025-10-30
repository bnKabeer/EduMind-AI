<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Learning Progress</h1>
      <p class="text-gray-600">Track your learning journey and see how you're improving over time.</p>
    </div>

    <!-- Overview Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="card">
        <div class="flex items-center">
          <div class="p-3 bg-primary-100 rounded-lg">
            <TrophyIcon class="w-6 h-6 text-primary-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm text-gray-600">Overall Score</p>
            <p class="text-2xl font-bold text-gray-900">{{ overallStats.averageScore }}%</p>
            <p class="text-xs text-green-600">+5% from last week</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="p-3 bg-blue-100 rounded-lg">
            <AcademicCapIcon class="w-6 h-6 text-blue-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm text-gray-600">Subjects Studied</p>
            <p class="text-2xl font-bold text-gray-900">{{ overallStats.subjectsStudied }}</p>
            <p class="text-xs text-gray-500">Active learning</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="p-3 bg-green-100 rounded-lg">
            <ClockIcon class="w-6 h-6 text-green-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm text-gray-600">Study Hours</p>
            <p class="text-2xl font-bold text-gray-900">{{ overallStats.totalHours }}</p>
            <p class="text-xs text-green-600">This month</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="p-3 bg-purple-100 rounded-lg">
            <FireIcon class="w-6 h-6 text-purple-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm text-gray-600">Current Streak</p>
            <p class="text-2xl font-bold text-gray-900">{{ overallStats.streak }}</p>
            <p class="text-xs text-purple-600">Days active</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Performance Chart -->
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Performance Over Time</h2>
        <div class="h-64">
          <canvas ref="performanceChart"></canvas>
        </div>
      </div>

      <!-- Subject Breakdown -->
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Subject Performance</h2>
        <div class="space-y-4">
          <div v-for="subject in subjectProgress" :key="subject.name" class="space-y-2">
            <div class="flex justify-between items-center">
              <span class="font-medium text-gray-900">{{ subject.name }}</span>
              <span class="text-sm text-gray-600">{{ subject.score }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div 
                class="h-2 rounded-full transition-all duration-500"
                :class="getScoreColor(subject.score)"
                :style="{ width: `${subject.score}%` }"
              ></div>
            </div>
            <div class="flex justify-between text-xs text-gray-500">
              <span>{{ subject.quizzesTaken }} quizzes</span>
              <span>{{ subject.timeSpent }}h studied</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div class="space-y-4">
          <div v-for="activity in recentActivity" :key="activity.id" class="flex items-start space-x-3">
            <div class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" :class="activity.bgColor">
              <component :is="activity.icon" class="w-4 h-4" :class="activity.iconColor" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900">{{ activity.title }}</p>
              <p class="text-sm text-gray-600">{{ activity.description }}</p>
              <p class="text-xs text-gray-500 mt-1">{{ formatDate(activity.date) }}</p>
            </div>
            <div class="text-sm font-medium" :class="activity.scoreColor">
              {{ activity.score }}
            </div>
          </div>
        </div>
      </div>

      <!-- Learning Goals -->
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Learning Goals</h2>
        <div class="space-y-4">
          <div v-for="goal in learningGoals" :key="goal.id" class="space-y-2">
            <div class="flex justify-between items-center">
              <span class="font-medium text-gray-900">{{ goal.title }}</span>
              <span class="text-sm text-gray-600">{{ goal.progress }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div 
                class="bg-primary-600 h-2 rounded-full transition-all duration-500"
                :style="{ width: `${goal.progress}%` }"
              ></div>
            </div>
            <div class="flex justify-between text-xs text-gray-500">
              <span>{{ goal.description }}</span>
              <span>Due: {{ formatDate(goal.dueDate) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Achievements -->
    <div class="card mt-8">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">Achievements</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div v-for="achievement in achievements" :key="achievement.id" class="text-center p-4 rounded-lg" :class="achievement.earned ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50 border border-gray-200'">
          <div class="w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center" :class="achievement.earned ? 'bg-yellow-100' : 'bg-gray-200'">
            <component :is="achievement.icon" class="w-6 h-6" :class="achievement.earned ? 'text-yellow-600' : 'text-gray-400'" />
          </div>
          <h3 class="font-medium text-sm" :class="achievement.earned ? 'text-gray-900' : 'text-gray-500'">
            {{ achievement.title }}
          </h3>
          <p class="text-xs text-gray-600 mt-1">{{ achievement.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { Chart, registerables } from 'chart.js'
import { 
  TrophyIcon, 
  AcademicCapIcon, 
  ClockIcon, 
  FireIcon,
  CheckCircleIcon,
  StarIcon,
  LightBulbIcon,
  BookOpenIcon
} from '@heroicons/vue/24/outline'

Chart.register(...registerables)

const performanceChart = ref(null)

const overallStats = ref({
  averageScore: 78,
  subjectsStudied: 3,
  totalHours: 24,
  streak: 7
})

const subjectProgress = ref([
  { name: 'Mathematics', score: 85, quizzesTaken: 8, timeSpent: 12 },
  { name: 'Physics', score: 72, quizzesTaken: 6, timeSpent: 8 },
  { name: 'Chemistry', score: 68, quizzesTaken: 4, timeSpent: 6 }
])

const recentActivity = ref([
  {
    id: 1,
    title: 'Math Quiz Completed',
    description: 'Algebra - Linear Equations',
    date: new Date(Date.now() - 2 * 60 * 60 * 1000),
    score: '85%',
    scoreColor: 'text-green-600',
    icon: CheckCircleIcon,
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600'
  },
  {
    id: 2,
    title: 'Study Session',
    description: 'Physics - Newton\'s Laws',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    score: '2h',
    scoreColor: 'text-blue-600',
    icon: BookOpenIcon,
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    id: 3,
    title: 'Chemistry Quiz',
    description: 'Organic Chemistry Basics',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    score: '72%',
    scoreColor: 'text-yellow-600',
    icon: CheckCircleIcon,
    bgColor: 'bg-yellow-100',
    iconColor: 'text-yellow-600'
  }
])

const learningGoals = ref([
  {
    id: 1,
    title: 'Master Calculus Basics',
    description: 'Complete derivatives and integrals',
    progress: 65,
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    title: 'Physics Problem Solving',
    description: 'Improve mechanics problem solving',
    progress: 40,
    dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000)
  },
  {
    id: 3,
    title: 'Chemistry Fundamentals',
    description: 'Understand chemical bonding',
    progress: 80,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  }
])

const achievements = ref([
  {
    id: 1,
    title: 'First Quiz',
    description: 'Complete your first quiz',
    icon: StarIcon,
    earned: true
  },
  {
    id: 2,
    title: 'Quiz Master',
    description: 'Complete 10 quizzes',
    icon: TrophyIcon,
    earned: true
  },
  {
    id: 3,
    title: 'Study Streak',
    description: '7 days in a row',
    icon: FireIcon,
    earned: true
  },
  {
    id: 4,
    title: 'Perfect Score',
    description: 'Get 100% on a quiz',
    icon: StarIcon,
    earned: false
  },
  {
    id: 5,
    title: 'Knowledge Seeker',
    description: 'Study 3 different subjects',
    icon: LightBulbIcon,
    earned: true
  },
  {
    id: 6,
    title: 'Marathon Learner',
    description: 'Study for 50 hours',
    icon: ClockIcon,
    earned: false
  }
])

const getScoreColor = (score) => {
  if (score >= 80) return 'bg-green-500'
  if (score >= 70) return 'bg-yellow-500'
  return 'bg-red-500'
}

const formatDate = (date) => {
  const now = new Date()
  const diffTime = Math.abs(now - date)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  
  return date.toLocaleDateString()
}

const createPerformanceChart = () => {
  const ctx = performanceChart.value.getContext('2d')
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
      datasets: [
        {
          label: 'Math',
          data: [65, 70, 75, 80, 82, 85],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4
        },
        {
          label: 'Physics',
          data: [55, 60, 65, 68, 70, 72],
          borderColor: 'rgb(16, 185, 129)',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4
        },
        {
          label: 'Chemistry',
          data: [50, 55, 58, 62, 65, 68],
          borderColor: 'rgb(139, 92, 246)',
          backgroundColor: 'rgba(139, 92, 246, 0.1)',
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: function(value) {
              return value + '%'
            }
          }
        }
      }
    }
  })
}

onMounted(async () => {
  await nextTick()
  createPerformanceChart()
})
</script>