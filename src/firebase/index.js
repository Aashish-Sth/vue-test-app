import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD9o1ayAQXLxErtBKqhbBP1RDztYQ5XwQ4",
  authDomain: "vue-test-e9087.firebaseapp.com",
  databaseURL:
    "https://vue-test-e9087-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "vue-test-e9087",
  storageBucket: "vue-test-e9087.firebasestorage.app",
  messagingSenderId: "468244499516",
  appId: "1:468244499516:web:e4182aa1b6d9d31c73c739",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getDatabase(app);
const auth = getAuth(app);
export { auth, db };
