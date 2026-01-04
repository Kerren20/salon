// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA9TZt0NKu3Ocp8L5aMKimG7ZsAHKpzoXk",
  authDomain: "salon-5bdc7.firebaseapp.com",
  projectId: "salon-5bdc7",
  storageBucket: "salon-5bdc7.firebasestorage.app",
  messagingSenderId: "1034016164821",
  appId: "1:1034016164821:web:f02f04b0b7451b8ce40b5c",
  measurementId: "G-QZ1FQTNQVT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);