// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC9eA8vgtTD0HLgLOLi5zQSFy0c9Nn6dGo",
  authDomain: "chat-c0c7b.firebaseapp.com",
  projectId: "chat-c0c7b",
  storageBucket: "chat-c0c7b.firebasestorage.app",
  messagingSenderId: "904626306087",
  appId: "1:904626306087:web:ff1aa3184f817af1be6202"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth(app)
export const provider=new GoogleAuthProvider()
export const db=getFirestore(app)