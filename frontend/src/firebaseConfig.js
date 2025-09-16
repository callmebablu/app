// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBpuJK3Hn42vTwUTL2JDMtQYuXxrV-FldM",
  authDomain: "land-registry-dd1dd.firebaseapp.com",
  projectId: "land-registry-dd1dd",
  storageBucket: "land-registry-dd1dd.firebasestorage.app",
  messagingSenderId: "1023214300376",
  appId: "1:1023214300376:web:d7d5e242d4c951f349fbad",
  measurementId: "G-KV12D20DTB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);