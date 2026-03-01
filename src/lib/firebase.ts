import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBMzAjZx6F69LXcEeS18kmK-REuTUpyajs",
  authDomain: "gardening-dash.firebaseapp.com",
  projectId: "gardening-dash",
  storageBucket: "gardening-dash.firebasestorage.app",
  messagingSenderId: "519100984621",
  appId: "1:519100984621:web:c7536e18cc00af5def37a4",
  measurementId: "G-DDZSD6TNRL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Debug: log connection status
console.log('[Firebase] Initialized — projectId:', firebaseConfig.projectId);

export default app;
