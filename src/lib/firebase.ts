import { initializeApp, getApps, type FirebaseOptions } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Read config from environment with safe fallbacks to avoid runtime crashes in dev/preview
const safe = (v: string | undefined, fallback: string) => (v && v !== '' ? v : fallback);

const envConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const isFirebaseConfigured = Boolean(
  envConfig.apiKey && envConfig.projectId && envConfig.appId
);

const firebaseConfig: FirebaseOptions = {
  apiKey: safe(envConfig.apiKey, 'dev-placeholder'),
  authDomain: safe(envConfig.authDomain, 'placeholder.firebaseapp.com'),
  projectId: safe(envConfig.projectId, 'placeholder-project'),
  storageBucket: safe(envConfig.storageBucket, 'placeholder.appspot.com'),
  messagingSenderId: safe(envConfig.messagingSenderId, '1234567890'),
  appId: safe(envConfig.appId, '1:1234567890:web:placeholder'),
};

if (!isFirebaseConfigured) {
  console.warn(
    '[Firebase] Missing configuration. Auth and database features will be disabled until environment variables are set.'
  );
}

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;