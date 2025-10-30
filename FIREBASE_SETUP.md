# 🔥 Firebase Setup Guide for EduMind AI

## Quick Setup (5 minutes)

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Enter project name: `edumind-ai-sadik`
4. Disable Google Analytics (optional for hackathon)
5. Click "Create project"

### 2. Enable Authentication

1. In Firebase console, go to **Authentication** → **Get started**
2. Click **Sign-in method** tab
3. Enable **Email/Password**
4. Click **Save**

### 3. Create Firestore Database

1. Go to **Firestore Database** → **Create database**
2. Choose **Start in test mode** (for hackathon)
3. Select your preferred location
4. Click **Done**

### 4. Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click **Web app** icon (`</>`)
4. Enter app name: `EduMind AI`
5. Click **Register app**
6. Copy the config object

### 5. Update Environment Variables

Edit your `.env` file with the Firebase config:

```env
# Replace these with your actual Firebase config values
VITE_FIREBASE_API_KEY=AIzaSyC...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456

# Optional: Add your OpenAI API key for AI features
VITE_OPENAI_API_KEY=sk-your-openai-key-here
```

### 6. Test the Setup

1. Restart your dev server: `npm run dev`
2. Go to `http://localhost:3000`
3. Try registering a new account
4. Take a quiz to test Firestore

## 🤖 OpenAI Setup (Optional)

### Get API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up/Login
3. Click **Create new secret key**
4. Copy the key (starts with `sk-`)
5. Add to `.env`: `VITE_OPENAI_API_KEY=sk-your-key`

### Test AI Features

1. Go to **AI Assistant** in the app
2. Ask a question like "Explain photosynthesis"
3. You should get a detailed AI response

## 🚀 Deployment Setup

### Install Firebase CLI

```bash
npm install -g firebase-tools
firebase login
```

### Initialize Firebase Hosting

```bash
firebase init
```

Select:
- **Hosting**: Configure files for Firebase Hosting
- **Firestore**: Configure security rules and indexes
- Use existing project (select your Firebase project)
- Public directory: `dist`
- Single-page app: **Yes**
- Overwrite index.html: **No**

### Deploy

```bash
npm run deploy
```

Your app will be live at: `https://your-project.firebaseapp.com`

## 🔒 Security Rules (Production)

For production, update `firestore.rules`:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Quiz results are user-specific
    match /quiz-results/{document} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Public quiz questions (read-only)
    match /quiz-questions/{document} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins should write
    }
  }
}
```

## 🐛 Troubleshooting

### Common Issues

**"Firebase not configured"**
- Check that all environment variables are set correctly
- Restart the dev server after changing `.env`

**"Permission denied" errors**
- Make sure Firestore is in test mode
- Check that authentication is enabled

**"Network error"**
- Verify your Firebase project is active
- Check internet connection

### Demo Mode

If Firebase isn't configured, the app runs in demo mode with:
- Local state management (no persistence)
- Sample data and responses
- All features work except data saving

## 📊 Sample Data

The app includes comprehensive sample data:
- **30+ quiz questions** across Math, Physics, Chemistry, Biology
- **Multiple difficulty levels** (easy, medium, hard)
- **Topic categorization** for weakness analysis
- **Sample user profiles** and progress data

## 🎯 Hackathon Tips

1. **Quick Demo**: Use demo mode for immediate presentation
2. **Live Data**: Set up Firebase for real user accounts
3. **AI Features**: Add OpenAI key for impressive AI tutoring
4. **Mobile Ready**: App is fully responsive
5. **Fast Deploy**: One command deployment to Firebase

## 🏆 Ready to Win!

Your EduMind AI platform is now ready with:
- ✅ User authentication
- ✅ Smart quiz system
- ✅ AI study assistant
- ✅ Progress tracking
- ✅ Responsive design
- ✅ Production deployment

Good luck with your hackathon! 🚀