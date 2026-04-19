import { auth, db } from "../firebase";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendEmailVerification, 
  signOut
} from "firebase/auth";
import { ref, set } from "firebase/database";



//sign up//
export const signUp = async (email, password, username) => {
  try {
    const passwordRegex = /^(?=.*[0-9])(?=.*[@#$%&*?])[A-Za-z\d@#$%&*?]{9,}$/;

    if (!passwordRegex.test(password)) {
      return {
        status: "weak-password",
        message: "Password must be at least 9 characters, include 1 number and 1 special character (@#$%&*?)"
      };
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // If either of these fail, we still return a clear error
    try {
      await sendEmailVerification(user);
      await set(ref(db, 'users/' + user.uid), { username, email });
    } catch (postSignupError) {
      // User was created but something after failed — still tell the user
      return {
        status: "partial-success",
        message: "Account created but we couldn't send a verification email. Try logging in to resend.",
        user
      };
    }

    return {
      status: "success",
      message: "Account created! Check your email to verify.",
      user
    };

  } catch (error) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return {
          status: "email-in-use",
          message: "An account with this email already exists"
        };

      case "auth/invalid-email":
        return {
          status: "invalid-email",
          message: "Invalid email format"
        };

      case "auth/weak-password":
        // Firebase's own weak-password check (< 6 chars) as a fallback
        return {
          status: "weak-password",
          message: "Password is too weak"
        };

      default:
        return {
          status: "error",
          message: error.message
        };
    }
  }
};




//login//

export const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await user.reload();

    if (!user.emailVerified) {
      return {
        status: "not-verified",
        message: "Please verify your email before logging in"
      };
    }

    return {
      status: "success",
      user
    };

  } catch (error) {
    switch (error.code) {
      case "auth/invalid-credential":
        return {
          status: "invalid-credential",
          message: "Incorrect email or password"
        };

      case "auth/invalid-email":
        return {
          status: "invalid-email",
          message: "Invalid email format"
        };

      case "auth/user-disabled":
        return {
          status: "user-disabled",
          message: "This account has been disabled"
        };

      case "auth/too-many-requests":
        return {
          status: "too-many-requests",
          message: "Too many failed attempts. Please try again later"
        };

      default:
        return {
          status: "error",
          message: error.message
        };
    }
  }
};


//logout//
export const logout = async() =>{
  try {
    await signOut(auth);
    return{status : "sucess"};
  }catch (error){
    return{status : "error",message:"error.message"};
  }
}



//contact//

export const contact = (name, email, query) => {
  if(!email.includes("@")){
    return Promise.reject(new Error ("Invalid emial"));
  }

  return set(ref(db, 'contacts/'+Date.now()),{
    name,
    email,
    query,
    createdAt:new Date().toISOString()
  });
  };



  //book//

  export const book = (name, date, phone) => {
  const phoneRegex = /^[0-9]{10}$/;

  if (!phoneRegex.test(phone)) {
    return Promise.reject(new Error("Invalid number"));
  }

  // ✅ Get current logged in user
  const user = auth.currentUser;

  if (!user) {
    return Promise.reject(new Error("You must be logged in to book"));
  }

  // ✅ Saves under users/uid/bookings/ instead of bookform/
  return set(ref(db, 'users/' + user.uid + '/bookings/' + Date.now()), {
    name,
    date,
    phone,
    createdAt: new Date().toISOString()
  });
};