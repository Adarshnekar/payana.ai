// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBOi4skUAM3gHpb6EoLAkgLvOHSG1ER5RU",
  authDomain: "payana-ai.firebaseapp.com",
  projectId: "payana-ai",
  storageBucket: "payana-ai.firebasestorage.app",
  messagingSenderId: "238568134378",
  appId: "1:238568134378:web:0af236281d0e3cff30a993",
  measurementId: "G-20KH38JQ6D",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only in browser environments)
const analytics = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null,
);

// Initialize Auth
const auth = getAuth(app);

// Initialize Firestore
const db = getFirestore(app);

export { app, analytics, auth, db };
