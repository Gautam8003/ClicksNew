import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import { ref, set, get, onValue } from "firebase/database"; // ✅ single import line

// ─── Sign Up ──────────────────────────────────────────────────────────────────
export const signUp = async (email, password, username) => {
  try {
    const passwordRegex = /^(?=.*[0-9])(?=.*[@#$%&*?])[A-Za-z\d@#$%&*?]{9,}$/;
    if (!passwordRegex.test(password)) {
      return {
        status: "weak-password",
        message: "Password must be at least 9 characters, include 1 number and 1 special character (@#$%&*?)",
      };
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    try {
      await sendEmailVerification(user);
      await set(ref(db, "users/" + user.uid), { username, email });
    } catch (postSignupError) {
      return {
        status: "partial-success",
        message: "Account created but we couldn't send a verification email. Try logging in to resend.",
        user,
      };
    }

    return {
      status: "success",
      message: "Account created! Check your email to verify.",
      user,
    };
  } catch (error) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return { status: "email-in-use", message: "An account with this email already exists" };
      case "auth/invalid-email":
        return { status: "invalid-email", message: "Invalid email format" };
      case "auth/weak-password":
        return { status: "weak-password", message: "Password is too weak" };
      default:
        return { status: "error", message: error.message };
    }
  }
};

// ─── Login ────────────────────────────────────────────────────────────────────
export const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await user.reload();

    if (!user.emailVerified) {
      return { status: "not-verified", message: "Please verify your email before logging in" };
    }

    return { status: "success", user };
  } catch (error) {
    switch (error.code) {
      case "auth/invalid-credential":
        return { status: "invalid-credential", message: "Incorrect email or password" };
      case "auth/invalid-email":
        return { status: "invalid-email", message: "Invalid email format" };
      case "auth/user-disabled":
        return { status: "user-disabled", message: "This account has been disabled" };
      case "auth/too-many-requests":
        return { status: "too-many-requests", message: "Too many failed attempts. Please try again later" };
      default:
        return { status: "error", message: error.message };
    }
  }
};

// ─── Logout ───────────────────────────────────────────────────────────────────
export const logout = async () => {
  try {
    await signOut(auth);
    localStorage.removeItem("isAdmin"); // ✅ clear it here, once, for everywhere
    return { status: "success" };
  } catch (error) {
    return { status: "error", message: error.message };
  }
};
// ─── Contact ──────────────────────────────────────────────────────────────────
export const contact = (name, email, query) => {
  if (!email.includes("@")) {
    return Promise.reject(new Error("Invalid email"));
  }

  return set(ref(db, "contacts/" + Date.now()), {
    name,
    email,
    query,
    createdAt: new Date().toISOString(),
  });
};

// ─── Check Date ───────────────────────────────────────────────────────────────
export const checkDateBooked = async (date) => {
  try {
    const snap = await get(ref(db, "bookings/" + date));
    return snap.exists();
  } catch (error) {
    throw new Error("Failed to check availability: " + error.message);
  }
};

// ─── Book ─────────────────────────────────────────────────────────────────────
export const book = async (name, date, time, phone, address) => {
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    return Promise.reject(new Error("Invalid phone number"));
  }

  const user = auth.currentUser;
  if (!user) {
    return Promise.reject(new Error("You must be logged in to book"));
  }

  const parseDate = (raw) => {
    const ddmmyyyy = /^(\d{2})-(\d{2})-(\d{4})$/;
    const yyyymmdd = /^(\d{4})-(\d{2})-(\d{2})$/;

    if (ddmmyyyy.test(raw)) {
      const [, dd, mm, yyyy] = raw.match(ddmmyyyy);
      return new Date(`${yyyy}-${mm}-${dd}`);
    }
    if (yyyymmdd.test(raw)) {
      return new Date(raw);
    }
    return null;
  };

  const selected = parseDate(date);
  if (!selected || isNaN(selected.getTime())) {
    return Promise.reject(new Error("Invalid date format. Please use the date picker."));
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selected < today) {
    return Promise.reject(new Error("Cannot book a past date. Please select a future date."));
  }
  if (selected.getTime() === today.getTime()) {
    return Promise.reject(new Error("Same-day booking is not allowed. Please book at least 1 day ahead."));
  }

  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (!timeRegex.test(time)) {
    return Promise.reject(new Error("Invalid time. Please use the time picker."));
  }

  const normalizedDate = selected.toISOString().split("T")[0];

  const isBooked = await checkDateBooked(normalizedDate);
  if (isBooked) {
    return Promise.reject(
      new Error(`Sorry, ${normalizedDate} is already booked. Please choose a different date.`)
    );
  }

  const timestamp = Date.now();

  await set(ref(db, "bookings/" + normalizedDate), {
    bookedBy: user.uid,
    name,
    date: normalizedDate,
    time,
    phone,
    address,
    createdAt: new Date().toISOString(),
  });

  await set(ref(db, "users/" + user.uid + "/bookings/" + timestamp), {
    name,
    date: normalizedDate,
    time,
    phone,
    address,
    createdAt: new Date().toISOString(),
  });
};

// ─── Listen to User Bookings ──────────────────────────────────────────────────
export const listenToUserBookings = (onData, onError) => {
  const user = auth.currentUser;

  if (!user) {
    onError?.("You must be logged in to view bookings");
    return () => {};
  }

  const bookingsRef = ref(db, "users/" + user.uid + "/bookings");

  const unsub = onValue(
    bookingsRef,
    (snap) => {
      if (!snap.exists()) {
        onData([]);
        return;
      }

      const bookings = Object.entries(snap.val())
        .map(([id, val]) => ({ id, ...val }))
        .sort((a, b) => Number(b.id) - Number(a.id));

      onData(bookings);
    },
    (error) => {
      onError?.(error.message);
    }
  );

  return unsub;
};