/**
 * Configuración Modular de Firebase v11+ (CDN oficial gstatic.com)
 * Reemplaza los valores de firebaseConfig con los de tu proyecto en Firebase Console.
 */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.3.0/firebase-app.js';
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.3.0/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  runTransaction,
  arrayUnion
} from 'https://www.gstatic.com/firebasejs/11.3.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyDChxcvKXZl7TosogSwSNXb9wLVTQO22qE',
  authDomain: 'qsvb-487fb.firebaseapp.com',
  projectId: 'qsvb-487fb',
  storageBucket: 'qsvb-487fb.firebasestorage.app',
  messagingSenderId: '529550070363',
  appId: '1:529550070363:web:9983590e2de4e98372e57e'
};

export function isFirebaseConfigured() {
  return (
    Boolean(firebaseConfig.apiKey) &&
    firebaseConfig.apiKey !== 'TU_API_KEY' &&
    Boolean(firebaseConfig.projectId) &&
    firebaseConfig.projectId !== 'tu-proyecto'
  );
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

/**
 * Autenticación anónima obligatoria al iniciar la aplicación.
 * Retorna el usuario autenticado con su UID criptográfico.
 */
export function initAuth() {
  return new Promise((resolve, reject) => {
    if (!isFirebaseConfigured()) {
      reject(new Error('FIREBASE_NOT_CONFIGURED'));
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        unsubscribe();
        resolve(user);
        return;
      }
      try {
        const cred = await signInAnonymously(auth);
        unsubscribe();
        resolve(cred.user);
      } catch (err) {
        unsubscribe();
        reject(err);
      }
    });
  });
}

export {
  app,
  auth,
  db,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  runTransaction,
  arrayUnion
};
