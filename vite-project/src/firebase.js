import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyCUH4NYvkXU2-HWjmBk2X7LEC4b5q444EU",
  authDomain: "vite-project-594c7.firebaseapp.com",
  projectId: "vite-project-594c7",
  storageBucket: "vite-project-594c7.firebasestorage.app",
  messagingSenderId: "700637571872",
  appId: "1:700637571872:web:1834912e2e9cd8785e0545"
};

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

export { app, auth }
