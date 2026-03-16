// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB61FW5S79gUj9r7R_m-zdc5JeDh1qZEtE",
  authDomain: "mayurishowcase.firebaseapp.com",
  projectId: "mayurishowcase",
  storageBucket: "mayurishowcase.firebasestorage.app",
  messagingSenderId: "812423506294",
  appId: "1:812423506294:web:29e0f631437bf69021f257",
  measurementId: "G-F0B5QVLHDJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);