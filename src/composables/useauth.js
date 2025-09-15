import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { ref } from "vue";

import { auth, db } from "@/firebase";
const user = ref(null);

let userAuthenticated = ref(false);

import { ref as dbRef, onValue } from "firebase/database";

const currentUser = ref(null);

const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
  if (firebaseUser) {
    user.value = firebaseUser;
    const profileRef = dbRef(db, "users/" + firebaseUser.uid);
    onValue(profileRef, (snapshot) => {
      if (snapshot.exists()) {
        currentUser.value = snapshot.val();
      } else {
        currentUser.value = null;
      }
    });
    userAuthenticated = true;
  } else {
    user.value = null;
    currentUser.value = null;
  }
});

export const useAuth = () => {
  const signup = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    return signOut(auth);
  };

  return {
    user,
    login,
    logout,
    signup,
    currentUser,
  };
};
