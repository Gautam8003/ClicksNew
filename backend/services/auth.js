import { db } from "../firebase";
import { ref, set } from "firebase/database";

/**
 * Submit a photography enquiry to Firebase Realtime Database.
 */
export const contact = (name, email, query) => {
  if (!email.includes("@")) {
    return Promise.reject(new Error("Please enter a valid email address"));
  }

  return set(ref(db, "contacts/" + Date.now()), {
    name,
    email,
    query,
    createdAt: new Date().toISOString(),
  });
};