import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDhm-MEJA4T7NXSyQTaBN4PdV5lxuONlV4",
  authDomain: "clicks-c98c2.firebaseapp.com",
  databaseURL: "https://clicks-c98c2-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "clicks-c98c2",
  storageBucket: "clicks-c98c2.firebasestorage.app",
  messagingSenderId: "849999404033",
  appId: "1:849999404033:web:2b06f22c91d18086e77400",
};

const app = initializeApp(firebaseConfig);

// ✅ ADD THIS
export const auth = getAuth(app);

// ✅ already correct
export const db = getDatabase(app);