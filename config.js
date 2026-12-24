// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDED2xpCV1Ah4w0LLisWzA1BbNyR8IG32Q",
  authDomain: "starc-ba8fe.firebaseapp.com",
  databaseURL: "https://starc-ba8fe-default-rtdb.firebaseio.com",
  projectId: "starc-ba8fe",
  storageBucket: "starc-ba8fe.firebasestorage.app",
  messagingSenderId: "776640566811",
  appId: "1:776640566811:web:5beeb4853d4b058aa8cabe",
  measurementId: "G-DH8Q9XGVYD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);