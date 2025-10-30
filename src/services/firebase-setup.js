// Firebase setup helper for EduMind AI
import { doc, setDoc, collection, addDoc } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { quizDatabase } from '@/data/quizQuestions'

// Initialize sample data in Firestore
export async function initializeSampleData() {
  try {
    console.log('Initializing sample quiz questions...')
    
    // Add quiz questions to Firestore
    for (const [subjectId, subjectData] of Object.entries(quizDatabase)) {
      for (const question of subjectData.questions) {
        await addDoc(collection(db, 'quiz-questions'), {
          ...question,
          subject: subjectId,
          createdAt: new Date()
        })
      }
    }
    
    // Add sample learning resources
    const sampleResources = [
      {
        title: 'Khan Academy - Algebra Basics',
        description: 'Comprehensive algebra course with interactive exercises',
        subject: 'math',
        topic: 'Algebra',
        type: 'video',
        url: 'https://www.khanacademy.org/math/algebra',
        difficulty: 'beginner'
      },
      {
        title: 'MIT Physics Lectures',
        description: 'Classical mechanics lectures from MIT',
        subject: 'physics',
        topic: 'Mechanics',
        type: 'video',
        url: 'https://ocw.mit.edu/courses/physics/',
        difficulty: 'advanced'
      },
      {
        title: 'Organic Chemistry Tutor',
        description: 'Step-by-step chemistry problem solving',
        subject: 'chemistry',
        topic: 'Organic Chemistry',
        type: 'video',
        url: 'https://www.youtube.com/c/TheOrganicChemistryTutor',
        difficulty: 'intermediate'
      }
    ]
    
    for (const resource of sampleResources) {
      await addDoc(collection(db, 'resources'), {
        ...resource,
        createdAt: new Date()
      })
    }
    
    console.log('Sample data initialized successfully!')
    
  } catch (error) {
    console.error('Error initializing sample data:', error)
  }
}

// Create demo user profile
export async function createDemoUser() {
  try {
    const demoUserId = 'demo-user-123'
    
    // Create demo user profile
    await setDoc(doc(db, 'users', demoUserId), {
      email: 'demo@edumind.ai',
      displayName: 'Demo Student',
      level: 'intermediate',
      subjects: ['math', 'physics', 'chemistry'],
      studyGoal: 15,
      createdAt: new Date(),
      notifications: {
        studyReminders: true,
        quizResults: true,
        achievements: true
      }
    })
    
    // Add sample quiz results
    const sampleResults = [
      {
        subject: 'math',
        score: 85,
        correct: 7,
        total: 8,
        weakAreas: ['Calculus'],
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        subject: 'physics',
        score: 72,
        correct: 5,
        total: 7,
        weakAreas: ['Thermodynamics'],
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      }
    ]
    
    for (const result of sampleResults) {
      await addDoc(collection(db, 'quiz-results'), {
        userId: demoUserId,
        ...result
      })
    }
    
    // Add sample progress data
    await setDoc(doc(db, 'progress', demoUserId), {
      totalQuizzes: 15,
      averageScore: 78,
      studyHours: 24,
      streak: 7,
      achievements: ['first-quiz', 'quiz-master', 'study-streak'],
      weeklyProgress: [65, 70, 75, 78],
      lastUpdated: new Date()
    })
    
    console.log('Demo user created successfully!')
    
  } catch (error) {
    console.error('Error creating demo user:', error)
  }
}

// Firebase configuration checker
export function checkFirebaseConfig() {
  const requiredEnvVars = [
    'VITE_FIREBASE_API_KEY',
    'VITE_FIREBASE_AUTH_DOMAIN',
    'VITE_FIREBASE_PROJECT_ID',
    'VITE_FIREBASE_STORAGE_BUCKET',
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
    'VITE_FIREBASE_APP_ID'
  ]
  
  const missingVars = requiredEnvVars.filter(varName => 
    !import.meta.env[varName] || import.meta.env[varName] === 'demo-api-key'
  )
  
  if (missingVars.length > 0) {
    console.warn('⚠️ Firebase not properly configured. Missing or demo values for:', missingVars)
    console.log('📝 To set up Firebase:')
    console.log('1. Create a Firebase project at https://console.firebase.google.com')
    console.log('2. Enable Authentication (Email/Password)')
    console.log('3. Create a Firestore database')
    console.log('4. Copy your config to .env file')
    return false
  }
  
  return true
}

// OpenAI configuration checker
export function checkOpenAIConfig() {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY
  
  if (!apiKey || apiKey === 'your-openai-api-key-here') {
    console.warn('⚠️ OpenAI API key not configured')
    console.log('📝 To enable AI features:')
    console.log('1. Get an API key from https://platform.openai.com/api-keys')
    console.log('2. Add VITE_OPENAI_API_KEY=your-key-here to .env file')
    console.log('3. Restart the development server')
    return false
  }
  
  return true
}