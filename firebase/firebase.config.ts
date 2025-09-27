// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAVrrmOSo8pScbqyu-a-IoFuQHPMx9O10A",
  authDomain: "next-firebase-654d6.firebaseapp.com",
  projectId: "next-firebase-654d6",
  storageBucket: "next-firebase-654d6.firebasestorage.app",
  messagingSenderId: "340527466048",
  appId: "1:340527466048:web:4423f86d68a562697801a5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export {db};

