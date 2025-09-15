# Firebase Deployment Instructions

## Prerequisites
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login to Firebase: `firebase login`

## Setup Steps

### 1. Firebase Project Setup
```bash
# Initialize Firebase project
firebase init

# Select:
# - Hosting
# - Functions
# - Firestore
```

### 2. Configure Firebase
Update `src/lib/firebase.ts` with your Firebase config from the Firebase Console.

### 3. Install Dependencies
```bash
# Install main dependencies
npm install

# Install function dependencies
cd functions && npm install && cd ..
```

### 4. Build and Deploy
```bash
# Build the React app
npm run build

# Deploy everything
firebase deploy

# Or deploy individually:
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy --only firestore:rules
```

### 5. Environment Setup
1. Enable Authentication in Firebase Console (Email/Password + Google)
2. Create Firestore database
3. Update security rules from `firestore.rules`

## One-Step Deploy Command
```bash
npm run build && firebase deploy
```

Your app will be live at: `https://your-project-id.web.app`