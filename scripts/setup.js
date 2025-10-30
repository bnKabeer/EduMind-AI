#!/usr/bin/env node

// EduMind AI Setup Script
const fs = require('fs')
const path = require('path')

console.log('🎓 EduMind AI Setup Script')
console.log('==========================\n')

// Check if .env exists
const envPath = path.join(process.cwd(), '.env')
const envExamplePath = path.join(process.cwd(), '.env.example')

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath)
    console.log('✅ Created .env file from .env.example')
  } else {
    console.log('❌ .env.example not found')
  }
} else {
  console.log('✅ .env file already exists')
}

console.log('\n📋 Setup Checklist:')
console.log('==================')

console.log('\n1. 🔥 Firebase Setup:')
console.log('   - Go to https://console.firebase.google.com')
console.log('   - Create a new project')
console.log('   - Enable Authentication (Email/Password)')
console.log('   - Create Firestore database')
console.log('   - Copy config values to .env file')

console.log('\n2. 🤖 OpenAI Setup (Optional):')
console.log('   - Get API key from https://platform.openai.com/api-keys')
console.log('   - Add VITE_OPENAI_API_KEY to .env file')

console.log('\n3. 🚀 Run the app:')
console.log('   npm run dev')

console.log('\n4. 🌐 Deploy (Optional):')
console.log('   npm install -g firebase-tools')
console.log('   firebase login')
console.log('   firebase init')
console.log('   npm run deploy')

console.log('\n📝 Demo Account:')
console.log('   Email: demo@edumind.ai')
console.log('   Password: demo123456')

console.log('\n🎯 Ready for your hackathon! Good luck! 🚀')