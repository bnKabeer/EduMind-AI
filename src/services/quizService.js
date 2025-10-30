// Quiz Service for dynamic question generation and management
import openaiService from './openai'
import { quizDatabase, getRandomQuestions } from '@/data/quizQuestions'

class QuizService {
  constructor() {
    this.cache = new Map() // Cache generated questions
    this.subjects = null
  }

  // Get available subjects (AI-generated or fallback)
  async getSubjects() {
    if (this.subjects) {
      return this.subjects
    }

    try {
      // Try to get AI-generated subjects
      this.subjects = await openaiService.generateSubjects()
      console.log('✅ Loaded AI-generated subjects')
    } catch (error) {
      console.warn('⚠️ Using fallback subjects:', error.message)
      // Use fallback subjects with icons
      this.subjects = this.getFallbackSubjectsWithIcons()
    }

    return this.subjects
  }

  // Generate quiz questions (AI or fallback)
  async generateQuiz(subjectId, questionCount, difficulty = 'mixed') {
    const cacheKey = `${subjectId}_${questionCount}_${difficulty}`
    
    // Check cache first
    if (this.cache.has(cacheKey)) {
      console.log('📦 Using cached questions')
      return this.cache.get(cacheKey)
    }

    try {
      // Try AI generation first
      const subject = await this.getSubjectById(subjectId)
      if (!subject) {
        throw new Error('Subject not found')
      }

      console.log(`🤖 Generating ${questionCount} AI questions for ${subject.name}...`)
      const questions = await openaiService.generateQuizQuestions(
        subject.name, 
        difficulty, 
        questionCount
      )

      if (questions && questions.length > 0) {
        const quiz = {
          subject: subject.name,
          subjectId: subjectId,
          questions: questions,
          generatedBy: 'ai',
          timestamp: new Date()
        }

        // Cache the result
        this.cache.set(cacheKey, quiz)
        console.log('✅ AI questions generated successfully')
        return quiz
      }
    } catch (error) {
      console.warn('⚠️ AI generation failed, using fallback:', error.message)
    }

    // Fallback to pre-built questions
    return this.getFallbackQuiz(subjectId, questionCount)
  }

  // Get subject by ID
  async getSubjectById(subjectId) {
    const subjects = await this.getSubjects()
    return subjects.find(s => s.id === subjectId)
  }

  // Fallback quiz using pre-built questions
  getFallbackQuiz(subjectId, questionCount) {
    console.log('📚 Using pre-built questions')
    
    // Map new subject IDs to existing quiz database
    const subjectMapping = {
      'mathematics': 'math',
      'physics': 'physics',
      'chemistry': 'chemistry',
      'biology': 'biology',
      'computer_science': 'math', // Use math questions as fallback
      'history': 'biology' // Use biology questions as fallback
    }

    const mappedSubject = subjectMapping[subjectId] || 'math'
    const questions = getRandomQuestions(mappedSubject, questionCount)
    
    if (questions.length === 0) {
      // Generate sample questions if none available
      return this.generateSampleQuiz(subjectId, questionCount)
    }

    const subjects = this.getFallbackSubjectsWithIcons()
    const subject = subjects.find(s => s.id === subjectId)

    return {
      subject: subject?.name || 'Unknown Subject',
      subjectId: subjectId,
      questions: questions,
      generatedBy: 'fallback',
      timestamp: new Date()
    }
  }

  // Generate sample quiz when no questions available
  generateSampleQuiz(subjectId, questionCount) {
    const subjects = this.getFallbackSubjectsWithIcons()
    const subject = subjects.find(s => s.id === subjectId)
    
    const sampleQuestions = []
    for (let i = 0; i < Math.min(questionCount, 3); i++) {
      sampleQuestions.push({
        id: `sample_${subjectId}_${i}`,
        question: `Sample ${subject?.name || 'Subject'} question ${i + 1}. This is a demonstration question.`,
        options: [
          'Option A - Correct answer',
          'Option B - Incorrect',
          'Option C - Incorrect',
          'Option D - Incorrect'
        ],
        correct: 0,
        topic: 'Sample Topic',
        difficulty: 'easy',
        explanation: 'This is a sample question for demonstration purposes.'
      })
    }

    return {
      subject: subject?.name || 'Sample Subject',
      subjectId: subjectId,
      questions: sampleQuestions,
      generatedBy: 'sample',
      timestamp: new Date()
    }
  }

  // Get fallback subjects with icons
  getFallbackSubjectsWithIcons() {
    return [
      {
        id: 'mathematics',
        name: 'Mathematics',
        description: 'Algebra, Calculus, Geometry, Statistics',
        difficulty: 'Mixed',
        estimatedQuestions: 100,
        icon: 'CalculatorIcon',
        bgColor: 'bg-blue-100',
        iconColor: 'text-blue-600'
      },
      {
        id: 'physics',
        name: 'Physics',
        description: 'Mechanics, Thermodynamics, Electromagnetism',
        difficulty: 'Intermediate',
        estimatedQuestions: 80,
        icon: 'AcademicCapIcon',
        bgColor: 'bg-green-100',
        iconColor: 'text-green-600'
      },
      {
        id: 'chemistry',
        name: 'Chemistry',
        description: 'Organic, Inorganic, Physical Chemistry',
        difficulty: 'Advanced',
        estimatedQuestions: 75,
        icon: 'BeakerIcon',
        bgColor: 'bg-purple-100',
        iconColor: 'text-purple-600'
      },
      {
        id: 'biology',
        name: 'Biology',
        description: 'Cell Biology, Genetics, Ecology, Evolution',
        difficulty: 'Beginner',
        estimatedQuestions: 90,
        icon: 'BookOpenIcon',
        bgColor: 'bg-emerald-100',
        iconColor: 'text-emerald-600'
      },
      {
        id: 'computer_science',
        name: 'Computer Science',
        description: 'Programming, Algorithms, Data Structures',
        difficulty: 'Intermediate',
        estimatedQuestions: 120,
        icon: 'ComputerDesktopIcon',
        bgColor: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
      },
      {
        id: 'history',
        name: 'History',
        description: 'World History, Ancient Civilizations, Modern Era',
        difficulty: 'Beginner',
        estimatedQuestions: 60,
        icon: 'GlobeAltIcon',
        bgColor: 'bg-amber-100',
        iconColor: 'text-amber-600'
      }
    ]
  }

  // Clear cache
  clearCache() {
    this.cache.clear()
    this.subjects = null
  }

  // Get cache stats
  getCacheStats() {
    return {
      cachedQuizzes: this.cache.size,
      subjects: this.subjects ? this.subjects.length : 0
    }
  }
}

export default new QuizService()