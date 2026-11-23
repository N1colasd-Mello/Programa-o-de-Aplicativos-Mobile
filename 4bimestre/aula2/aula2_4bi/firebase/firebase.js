import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyC6zfMdrMTsnKKY18qqWdqPpfKgcUCARgY',
  authDomain: 'sabrinasato-82822.firebaseapp.com',
  projectId: 'sabrinasato-82822',
  storageBucket: 'sabrinasato-82822.firebasestorage.app',
  messagingSenderId: '251914598073',
  appId: '1:251914598073:web:f619a8f0d5ee3ea9e24d68'
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default db;
