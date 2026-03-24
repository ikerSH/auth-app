import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAQ2AO2wxTyVoFRyUh9FrADSw5geskMU9A",
  authDomain: "app-portfolio-2edc9.firebaseapp.com",
  projectId: "app-portfolio-2edc9",
  storageBucket: "app-portfolio-2edc9.firebasestorage.app",
  messagingSenderId: "56815354192",
  appId: "1:56815354192:web:4cf4afebf82a9068232c55",
  measurementId: "G-4Q4V3YS517"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);