// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD_1Jm8z62yLKj9M7evnUOAhsVFdbJMufw",
  authDomain: "netflixgpt-95576.firebaseapp.com",
  projectId: "netflixgpt-95576",
  storageBucket: "netflixgpt-95576.firebasestorage.app",
  messagingSenderId: "709763973053",
  appId: "1:709763973053:web:c88bd3a072f9d6d5d5dcd4",
  measurementId: "G-301KB1EL2Q",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
