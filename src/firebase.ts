import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

// Persist Firestore's active documents and queued writes in IndexedDB so the
// app can continue reading/writing cached pharmacy data while offline.
export const db = initializeFirestore(
  app,
  { localCache: persistentLocalCache() },
  firebaseConfig.firestoreDatabaseId
);

// Firebase Auth keeps the signed-in session in browser storage on the WebView.
export const auth = getAuth(app);
