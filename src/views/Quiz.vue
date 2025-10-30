<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Subject Selection -->
    <div v-if="!selectedSubject && !currentQuiz" class="space-y-6">
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">
          Choose Your Subject
        </h1>
        <p class="text-gray-600">
          Select a subject to start your personalized AI-generated quiz.
        </p>
        <div v-if="isLoadingSubjects" class="mt-4">
          <div
            class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"
          ></div>
          <p class="text-sm text-gray-500 mt-2">Loading subjects...</p>
        </div>
      </div>

      <div
        v-if="!isLoadingSubjects"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="subject in subjects"
          :key="subject.id"
          @click="selectSubject(subject)"
          class="card hover:shadow-lg transition-shadow cursor-pointer group"
        >
          <div class="text-center">
            <div
              class="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              :class="subject.bgColor || 'bg-gray-100'"
            >
              <component
                :is="getIconComponent(subject.icon)"
                class="w-8 h-8"
                :class="subject.iconColor || 'text-gray-600'"
              />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">
              {{ subject.name }}
            </h3>
            <p class="text-gray-600 text-sm mb-4">{{ subject.description }}</p>
            <div class="flex justify-between text-sm text-gray-500">
              <span>~{{ subject.estimatedQuestions }} questions available</span>
              <span>{{ subject.difficulty }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quiz Configuration -->
    <div v-if="selectedSubject && !currentQuiz" class="space-y-6">
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          Configure Your {{ selectedSubject.name }} Quiz
        </h1>
        <p class="text-gray-600">Customize your learning experience</p>
      </div>

      <div class="card max-w-2xl mx-auto">
        <div class="space-y-6">
          <!-- Subject Info -->
          <div class="text-center p-4 bg-gray-50 rounded-lg">
            <div
              class="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center"
              :class="selectedSubject.bgColor || 'bg-gray-100'"
            >
              <component
                :is="getIconComponent(selectedSubject.icon)"
                class="w-6 h-6"
                :class="selectedSubject.iconColor || 'text-gray-600'"
              />
            </div>
            <h3 class="font-semibold text-gray-900">
              {{ selectedSubject.name }}
            </h3>
            <p class="text-sm text-gray-600">
              {{ selectedSubject.description }}
            </p>
          </div>

          <!-- Question Count -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">
              How many questions would you like?
            </label>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                v-for="count in questionCountOptions"
                :key="count"
                @click="selectedQuestionCount = count"
                class="p-3 border-2 rounded-lg text-center transition-colors"
                :class="
                  selectedQuestionCount === count
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 hover:border-gray-400'
                "
              >
                <div class="font-semibold">{{ count }}</div>
                <div class="text-xs text-gray-500">
                  {{ getEstimatedTime(count) }}
                </div>
              </button>
            </div>
            <div class="mt-3">
              <label class="block text-sm text-gray-600 mb-2"
                >Custom amount:</label
              >
              <input
                v-model.number="customQuestionCount"
                type="number"
                min="1"
                max="50"
                placeholder="Enter number (1-50)"
                class="input-field w-full"
                @input="selectedQuestionCount = customQuestionCount"
              />
            </div>
          </div>

          <!-- Difficulty Level -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">
              Difficulty Level
            </label>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                v-for="level in difficultyLevels"
                :key="level.value"
                @click="selectedDifficulty = level.value"
                class="p-3 border-2 rounded-lg text-center transition-colors"
                :class="
                  selectedDifficulty === level.value
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 hover:border-gray-400'
                "
              >
                <div class="font-semibold">{{ level.label }}</div>
                <div class="text-xs text-gray-500">{{ level.description }}</div>
              </button>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex space-x-3 pt-4">
            <button @click="goBack" class="btn-secondary flex-1">
              ← Back to Subjects
            </button>
            <button
              @click="startQuiz"
              :disabled="!selectedQuestionCount || isGeneratingQuiz"
              class="btn-primary flex-1 disabled:opacity-50"
            >
              <div
                v-if="isGeneratingQuiz"
                class="flex items-center justify-center"
              >
                <div
                  class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                ></div>
                Generating Quiz...
              </div>
              <span v-else
                >Start Quiz ({{ selectedQuestionCount }} questions)</span
              >
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Quiz Interface -->
    <div v-else class="space-y-6">
      <!-- Progress Bar -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm font-medium text-gray-700">
            Question {{ currentQuestionIndex + 1 }} of
            {{ currentQuiz?.questions?.length || 0 }}
          </span>
          <span class="text-sm text-gray-500">{{
            currentQuiz?.subject || ""
          }}</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2">
          <div
            class="bg-primary-600 h-2 rounded-full transition-all duration-300"
            :style="{
              width: `${
                currentQuiz?.questions
                  ? ((currentQuestionIndex + 1) /
                      currentQuiz.questions.length) *
                    100
                  : 0
              }%`,
            }"
          ></div>
        </div>
      </div>

      <!-- Question Card -->
      <div v-if="currentQuestion" class="card">
        <div class="mb-6">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">
            {{ currentQuestion.question }}
          </h2>

          <div class="space-y-3">
            <div
              v-for="(option, index) in currentQuestion.options"
              :key="index"
              @click="selectAnswer(index)"
              class="p-4 border-2 rounded-lg cursor-pointer transition-colors"
              :class="getOptionClass(index)"
            >
              <div class="flex items-center">
                <div
                  class="w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center"
                  :class="
                    selectedAnswer === index
                      ? 'border-primary-600 bg-primary-600'
                      : 'border-gray-300'
                  "
                >
                  <div
                    v-if="selectedAnswer === index"
                    class="w-2 h-2 bg-white rounded-full"
                  ></div>
                </div>
                <span class="text-gray-900">{{ option }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-between">
          <button
            @click="previousQuestion"
            :disabled="currentQuestionIndex === 0"
            class="btn-secondary disabled:opacity-50"
          >
            Previous
          </button>

          <button
            @click="nextQuestion"
            :disabled="selectedAnswer === null"
            class="btn-primary disabled:opacity-50"
          >
            {{ isLastQuestion ? "Finish Quiz" : "Next" }}
          </button>
        </div>
      </div>

      <!-- Loading State for Quiz -->
      <div v-else-if="currentQuiz && !currentQuestion" class="card">
        <div class="text-center py-8">
          <div
            class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"
          ></div>
          <p class="text-gray-600">Loading question...</p>
        </div>
      </div>
    </div>

    <!-- Results Modal -->
    <div
      v-if="showResults && results"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-xl max-w-2xl w-full p-6">
        <div class="text-center mb-6">
          <div
            class="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
            :class="results.score >= 70 ? 'bg-green-100' : 'bg-red-100'"
          >
            <TrophyIcon
              v-if="results.score >= 70"
              class="w-10 h-10 text-green-600"
            />
            <ExclamationTriangleIcon v-else class="w-10 h-10 text-red-600" />
          </div>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Quiz Complete!</h2>
          <p class="text-gray-600">{{ results.message }}</p>
        </div>

        <div class="grid grid-cols-3 gap-4 mb-6">
          <div class="text-center">
            <div class="text-2xl font-bold text-primary-600">
              {{ results.score }}%
            </div>
            <div class="text-sm text-gray-600">Score</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-green-600">
              {{ results.correct }}
            </div>
            <div class="text-sm text-gray-600">Correct</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-red-600">
              {{ results.incorrect }}
            </div>
            <div class="text-sm text-gray-600">Incorrect</div>
          </div>
        </div>

        <div class="space-y-4 mb-6">
          <h3 class="font-semibold text-gray-900">Areas to Improve:</h3>
          <div class="space-y-2">
            <div
              v-for="area in results.weakAreas"
              :key="area"
              class="flex items-center text-sm"
            >
              <ExclamationCircleIcon class="w-4 h-4 text-yellow-500 mr-2" />
              <span class="text-gray-700">{{ area }}</span>
            </div>
          </div>

          <!-- Quiz Generation Info -->
          <div class="mt-4 p-3 bg-gray-50 rounded-lg">
            <div class="flex items-center text-xs text-gray-600">
              <div
                class="w-2 h-2 rounded-full mr-2"
                :class="getGenerationStatusColor()"
              ></div>
              <span>{{ getGenerationStatusText() }}</span>
            </div>
          </div>
        </div>

        <div class="flex space-x-3">
          <button @click="retakeQuiz" class="btn-secondary flex-1">
            Retake Quiz
          </button>
          <button @click="goToDashboard" class="btn-primary flex-1">
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  AcademicCapIcon,
  BeakerIcon,
  CalculatorIcon,
  TrophyIcon,
  ExclamationTriangleIcon,
  ExclamationCircleIcon,
  BookOpenIcon,
  ComputerDesktopIcon,
  GlobeAltIcon,
} from "@heroicons/vue/24/outline";
import { analyzeWeakAreas } from "@/data/quizQuestions";
import quizService from "@/services/quizService";

export default {
  name: "Quiz",
  components: {
    AcademicCapIcon,
    BeakerIcon,
    CalculatorIcon,
    TrophyIcon,
    ExclamationTriangleIcon,
    ExclamationCircleIcon,
    BookOpenIcon,
    ComputerDesktopIcon,
    GlobeAltIcon,
  },
  data() {
    return {
      // Quiz state
      currentQuiz: null,
      currentQuestionIndex: 0,
      selectedAnswer: null,
      answers: [],
      showResults: false,
      results: null,
      detailedResults: [],

      // Subject selection state
      subjects: [],
      selectedSubject: null,
      isLoadingSubjects: false,
      isGeneratingQuiz: false,

      // Quiz configuration
      selectedQuestionCount: 5,
      customQuestionCount: null,
      selectedDifficulty: "mixed",

      // Configuration options
      questionCountOptions: [3, 5, 10, 15],
      difficultyLevels: [
        { value: "easy", label: "Easy", description: "Basic concepts" },
        { value: "medium", label: "Medium", description: "Intermediate" },
        { value: "hard", label: "Hard", description: "Advanced" },
        { value: "mixed", label: "Mixed", description: "All levels" },
      ],

      // Icon mapping
      iconComponents: {
        CalculatorIcon,
        AcademicCapIcon,
        BeakerIcon,
        BookOpenIcon,
        ComputerDesktopIcon,
        GlobeAltIcon,
      },
    };
  },

  computed: {
    currentQuestion() {
      if (!this.currentQuiz) return null;
      return this.currentQuiz.questions[this.currentQuestionIndex];
    },

    isLastQuestion() {
      if (!this.currentQuiz) return false;
      return (
        this.currentQuestionIndex === this.currentQuiz.questions.length - 1
      );
    },
  },

  mounted() {
    // Load available subjects
    this.loadSubjects()
      .then(() => {
        // Check if a specific subject was requested
        const subjectParam = this.$route.params.subject;
        if (subjectParam) {
          const subject = this.subjects.find((s) => s.id === subjectParam);
          if (subject) {
            this.selectSubject(subject);
          }
        }
      })
      .catch((error) => {
        console.error("Failed to load subjects:", error);
      });
  },

  methods: {
    getOptionClass(index) {
      if (this.selectedAnswer === index) {
        return "border-primary-600 bg-primary-50";
      }
      return "border-gray-300 hover:border-gray-400";
    },

    getIconComponent(iconName) {
      return this.iconComponents[iconName] || AcademicCapIcon;
    },

    getEstimatedTime(count) {
      const minutes = Math.ceil(count * 1.5); // 1.5 minutes per question
      return `~${minutes} min`;
    },

    selectSubject(subject) {
      this.selectedSubject = subject;
    },

    goBack() {
      this.selectedSubject = null;
      this.selectedQuestionCount = 5;
      this.selectedDifficulty = "mixed";
      this.customQuestionCount = null;
    },

    async startQuiz() {
      if (!this.selectedSubject || !this.selectedQuestionCount) return;

      this.isGeneratingQuiz = true;

      try {
        console.log(
          `🎯 Starting quiz: ${this.selectedSubject.name}, ${this.selectedQuestionCount} questions, ${this.selectedDifficulty} difficulty`
        );

        const quiz = await quizService.generateQuiz(
          this.selectedSubject.id,
          this.selectedQuestionCount,
          this.selectedDifficulty
        );

        if (!quiz || !quiz.questions || quiz.questions.length === 0) {
          throw new Error("No questions were generated");
        }

        // Validate quiz structure
        if (
          !Array.isArray(quiz.questions) ||
          quiz.questions.some((q) => !q.question || !q.options)
        ) {
          throw new Error("Invalid quiz structure received");
        }

        this.currentQuiz = quiz;
        this.currentQuestionIndex = 0;
        this.selectedAnswer = null;
        this.answers = [];
        this.detailedResults = [];
        this.showResults = false;

        console.log(
          `✅ Quiz started with ${quiz.questions.length} questions (${quiz.generatedBy})`
        );
      } catch (error) {
        console.error("Failed to generate quiz:", error);
        alert(
          `Failed to generate quiz: ${error.message}. Please try again or choose a different subject.`
        );
      } finally {
        this.isGeneratingQuiz = false;
      }
    },

    // Store detailed answer information for analysis
    recordAnswer(questionIndex, selectedIndex) {
      if (!this.currentQuiz || !this.currentQuiz.questions) return;

      const question = this.currentQuiz.questions[questionIndex];
      if (!question) return;

      const isCorrect = selectedIndex === question.correct;

      this.detailedResults[questionIndex] = {
        question: question,
        selectedAnswer: selectedIndex,
        correctAnswer: question.correct,
        isCorrect: isCorrect,
      };
    },

    selectAnswer(index) {
      this.selectedAnswer = index;
    },

    nextQuestion() {
      // Save answer and record details
      this.answers[this.currentQuestionIndex] = this.selectedAnswer;
      this.recordAnswer(this.currentQuestionIndex, this.selectedAnswer);

      if (this.isLastQuestion) {
        this.finishQuiz();
      } else {
        this.currentQuestionIndex++;
        this.selectedAnswer = this.answers[this.currentQuestionIndex] || null;
      }
    },

    previousQuestion() {
      if (this.currentQuestionIndex > 0) {
        this.answers[this.currentQuestionIndex] = this.selectedAnswer;
        if (this.selectedAnswer !== null) {
          this.recordAnswer(this.currentQuestionIndex, this.selectedAnswer);
        }
        this.currentQuestionIndex--;
        this.selectedAnswer = this.answers[this.currentQuestionIndex] || null;
      }
    },

    finishQuiz() {
      // Ensure last answer is recorded
      if (this.selectedAnswer !== null) {
        this.recordAnswer(this.currentQuestionIndex, this.selectedAnswer);
      }

      // Calculate results using the analysis function
      const weakAreas = analyzeWeakAreas(this.detailedResults);
      const correct = this.detailedResults.filter((r) => r.isCorrect).length;
      const total = this.detailedResults.length;
      const score = Math.round((correct / total) * 100);

      this.results = {
        score,
        correct,
        incorrect: total - correct,
        total,
        weakAreas: weakAreas.map((area) => area.topic),
        detailedWeakAreas: weakAreas,
        message: this.getScoreMessage(score),
        subject: this.currentQuiz.subjectId,
      };

      this.showResults = true;

      // Save results to Firestore (would be implemented)
      // saveQuizResults(this.results)
    },

    getScoreMessage(score) {
      if (score >= 90) return "Outstanding! You've mastered this material! 🌟";
      if (score >= 80)
        return "Excellent work! You have a strong understanding! 🎉";
      if (score >= 70) return "Good job! You're on the right track! 👍";
      if (score >= 60) return "Not bad! A bit more practice will help! 📚";
      return "Keep studying! You'll improve with more practice! 💪";
    },

    getGenerationStatusColor() {
      if (!this.currentQuiz) return "bg-gray-400";

      switch (this.currentQuiz.generatedBy) {
        case "ai":
          return "bg-green-500";
        case "fallback":
          return "bg-blue-500";
        case "sample":
          return "bg-yellow-500";
        default:
          return "bg-gray-400";
      }
    },

    getGenerationStatusText() {
      if (!this.currentQuiz) return "Unknown generation method";

      switch (this.currentQuiz.generatedBy) {
        case "ai":
          return "Questions generated by AI for personalized learning";
        case "fallback":
          return "Using curated question database";
        case "sample":
          return "Sample questions for demonstration";
        default:
          return "Unknown generation method";
      }
    },

    async retakeQuiz() {
      if (!this.selectedSubject) return;

      // Clear current quiz and regenerate
      this.currentQuiz = null;
      this.showResults = false;

      // Generate new questions
      await this.startQuiz();
    },

    goToDashboard() {
      this.$router.push("/dashboard");
    },

    async loadSubjects() {
      this.isLoadingSubjects = true;
      try {
        this.subjects = await quizService.getSubjects();
        console.log(`📚 Loaded ${this.subjects.length} subjects`);
      } catch (error) {
        console.error("Failed to load subjects:", error);
        // Use fallback subjects
        this.subjects = quizService.getFallbackSubjectsWithIcons();
      } finally {
        this.isLoadingSubjects = false;
      }
    },
  },
};
</script>
