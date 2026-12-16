import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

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

export const db = getDatabase(app);