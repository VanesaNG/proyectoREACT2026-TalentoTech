// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBCK_Wy_ZG05bv-WpBg7MOQ2SrGU5zTxwM",
  authDomain: "proyectoreact2026-talentotech.firebaseapp.com",
  projectId: "proyectoreact2026-talentotech",
  storageBucket: "proyectoreact2026-talentotech.firebasestorage.app",
  messagingSenderId: "70737030219",
  appId: "1:70737030219:web:b960984c305fbf2122b1ce",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };
