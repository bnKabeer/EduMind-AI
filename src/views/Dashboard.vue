<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Welcome Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">
        Welcome back, {{ userDisplayName }}! 👋
      </h1>
      <p class="text-gray-600 mt-2">
        Ready to continue your learning journey? Let's see what we can
        accomplish today.
      </p>
    </div>

    <!-- Quick Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="card">
        <div class="flex items-center">
          <div class="p-2 bg-primary-100 rounded-lg">
            <AcademicCapIcon class="w-6 h-6 text-primary-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm text-gray-600">Quizzes Taken</p>
            <p class="text-2xl font-bold text-gray-900">
              {{ stats.quizzesTaken }}
            </p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="p-2 bg-success/10 rounded-lg">
            <TrophyIcon class="w-6 h-6 text-success" />
          </div>
          <div class="ml-4">
            <p class="text-sm text-gray-600">Average Score</p>
            <p class="text-2xl font-bold text-gray-900">
              {{ stats.averageScore }}%
            </p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="p-2 bg-warning/10 rounded-lg">
            <ClockIcon class="w-6 h-6 text-warning" />
          </div>
          <div class="ml-4">
            <p class="text-sm text-gray-600">Study Time</p>
            <p class="text-2xl font-bold text-gray-900">
              {{ stats.studyTime }}h
            </p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="p-2 bg-purple-100 rounded-lg">
            <FireIcon class="w-6 h-6 text-purple-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm text-gray-600">Streak</p>
            <p class="text-2xl font-bold text-gray-900">
              {{ stats.streak }} days
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Main Content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Quick Actions -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <router-link
              to="/quiz"
              class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors group"
            >
              <div class="text-center">
                <PuzzlePieceIcon
                  class="w-8 h-8 text-gray-400 group-hover:text-primary-600 mx-auto mb-2"
                />
                <h3 class="font-medium text-gray-900">AI-Generated Quiz</h3>
                <p class="text-sm text-gray-600">
                  Custom questions just for you
                </p>
              </div>
            </router-link>

            <router-link
              to="/assistant"
              class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors group"
            >
              <div class="text-center">
                <ChatBubbleLeftRightIcon
                  class="w-8 h-8 text-gray-400 group-hover:text-primary-600 mx-auto mb-2"
                />
                <h3 class="font-medium text-gray-900">AI Assistant</h3>
                <p class="text-sm text-gray-600">Get help studying</p>
              </div>
            </router-link>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">
            Recent Activity
          </h2>
          <div class="space-y-4">
            <div
              v-for="activity in recentActivity"
              :key="activity.id"
              class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
            >
              <div class="flex-shrink-0">
                <div
                  class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center"
                >
                  <component
                    :is="activity.icon"
                    class="w-4 h-4 text-primary-600"
                  />
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900">
                  {{ activity.title }}
                </p>
                <p class="text-sm text-gray-600">{{ activity.description }}</p>
              </div>
              <div class="text-sm text-gray-500">{{ activity.time }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Weak Areas -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">
            Areas to Improve
          </h2>
          <div class="space-y-3">
            <div
              v-for="area in weakAreas"
              :key="area.subject"
              class="flex items-center justify-between"
            >
              <div>
                <p class="font-medium text-gray-900">{{ area.subject }}</p>
                <p class="text-sm text-gray-600">{{ area.topic }}</p>
              </div>
              <div class="text-right">
                <div class="text-sm font-medium text-red-600">
                  {{ area.score }}%
                </div>
                <button class="text-xs text-primary-600 hover:text-primary-700">
                  Practice
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Recommended Study -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">
            Recommended for You
          </h2>
          <div class="space-y-3">
            <div
              v-for="recommendation in recommendations"
              :key="recommendation.id"
              class="p-3 bg-primary-50 rounded-lg"
            >
              <h3 class="font-medium text-gray-900 text-sm">
                {{ recommendation.title }}
              </h3>
              <p class="text-xs text-gray-600 mt-1">
                {{ recommendation.description }}
              </p>
              <button
                class="text-xs text-primary-600 hover:text-primary-700 mt-2"
              >
                Start Learning
              </button>
            </div>
          </div>
        </div>

        <!-- Study Streak -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">Study Streak</h2>
          <div class="text-center">
            <div class="text-3xl font-bold text-primary-600 mb-2">
              {{ stats.streak }}
            </div>
            <p class="text-sm text-gray-600 mb-4">Days in a row</p>
            <div class="flex justify-center space-x-1">
              <div
                v-for="day in 7"
                :key="day"
                class="w-6 h-6 rounded-full"
                :class="day <= stats.streak ? 'bg-primary-600' : 'bg-gray-200'"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";
import {
  AcademicCapIcon,
  TrophyIcon,
  ClockIcon,
  FireIcon,
  PuzzlePieceIcon,
  ChatBubbleLeftRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
} from "@heroicons/vue/24/outline";

export default {
  name: "Dashboard",
  components: {
    AcademicCapIcon,
    TrophyIcon,
    ClockIcon,
    FireIcon,
    PuzzlePieceIcon,
    ChatBubbleLeftRightIcon,
    BookOpenIcon,
    CheckCircleIcon,
  },
  data() {
    return {
      // Mock data - in real app, this would come from Firestore
      stats: {
        quizzesTaken: 12,
        averageScore: 78,
        studyTime: 24,
        streak: 5,
      },
      recentActivity: [
        {
          id: 1,
          icon: CheckCircleIcon,
          title: "Completed Math Quiz",
          description: "Algebra - Linear Equations",
          time: "2 hours ago",
        },
        {
          id: 2,
          icon: BookOpenIcon,
          title: "Studied with AI Assistant",
          description: "Physics - Newton's Laws",
          time: "1 day ago",
        },
        {
          id: 3,
          icon: TrophyIcon,
          title: "Achievement Unlocked",
          description: "Quiz Master - 10 quizzes completed",
          time: "2 days ago",
        },
      ],
      weakAreas: [
        { subject: "Mathematics", topic: "Calculus", score: 45 },
        { subject: "Physics", topic: "Thermodynamics", score: 52 },
        { subject: "Chemistry", topic: "Organic Chemistry", score: 38 },
      ],
      recommendations: [
        {
          id: 1,
          title: "Calculus Fundamentals",
          description: "Master the basics of derivatives and integrals",
        },
        {
          id: 2,
          title: "Physics Problem Solving",
          description: "Step-by-step approach to physics problems",
        },
        {
          id: 3,
          title: "Chemistry Reactions",
          description: "Understanding chemical reaction mechanisms",
        },
      ],
    };
  },
  computed: {
    userDisplayName() {
      return (
        this.authStore.userProfile?.displayName ||
        this.authStore.user?.displayName ||
        "Student"
      );
    },
  },
  created() {
    this.authStore = useAuthStore();
  },
  mounted() {
    // Load user stats and activity
    // This would typically fetch from Firestore
  },
};
</script>
