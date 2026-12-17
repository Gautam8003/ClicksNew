import { db } from "../firebase";
import { ref, set } from "firebase/database";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Submit a photography enquiry to Firebase Realtime Database.
 */
export const contact = (name, email, query) => {
  const cleanEmail = (email || "").trim();
  if (!EMAIL_REGEX.test(cleanEmail)) {
    return Promise.reject(
      new Error("Please enter a valid email address containing @ (e.g. name@example.com)")
    );
  }

  return set(ref(db, "contacts/" + Date.now()), {
    name: (name || "").trim(),
    email: cleanEmail,
    query: (query || "").trim(),
    createdAt: new Date().toISOString(),
  });
};
