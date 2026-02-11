// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyASnU75jfqcjx_dvBuXVzJHd36yYv2ElvU",
  authDomain: "expense-tracker-ultra.firebaseapp.com",
  projectId: "expense-tracker-ultra",
  storageBucket: "expense-tracker-ultra.firebasestorage.app",
  messagingSenderId: "26249965167",
  appId: "1:26249965167:web:28e8a5912617cafa8e279a",
  measurementId: "G-J0ZN85QWW4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);