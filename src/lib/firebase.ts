import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// The Firebase web config is public by design (it is not a secret).
// Access is protected by Firestore security rules + Firebase Authentication.
const firebaseConfig = {
  apiKey: 'AIzaSyDIXJaoLTnrCrVOiT3SdvOC5WP_quS045I',
  authDomain: 'zorvexaura-96603.firebaseapp.com',
  projectId: 'zorvexaura-96603',
  storageBucket: 'zorvexaura-96603.firebasestorage.app',
  messagingSenderId: '607424544012',
  appId: '1:607424544012:web:37f048911be08624c6dd29',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
