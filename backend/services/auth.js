import { auth, db } from "../firebase";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendEmailVerification 
} from "firebase/auth";
import { ref, set } from "firebase/database";


export const signUp = async (email, password, username) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await sendEmailVerification(user);

    await set(ref(db, 'users/' + user.uid), {
      username,
      email
    });

    return user;

  } catch (error) {
    throw error;
  }
};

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
    return {
      status: "error",
      message: error.message
    };
  }
};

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

  export const book = (name , date, phone) => {
      const phoneRegex = /^[0-9]{10}$/;
6
    if (!phoneRegex.test(phone)){
        return Promise.reject(new Error("invalid number"));
      }

      return set(ref(db, 'bookform/'+Date.now()),{
        name,
        date,
        phone,
        createdAt:new Date().toISOString()
      });
  };