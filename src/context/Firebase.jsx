import { useState } from "react";
import { getUserData, getUserDataByEmail } from "../config/firebase";
import { signupWithEmailAndPassword, signinWithGoogle, loginWithEmailAndPassword, addUser } from "../config/firebase";
import { FirebaseContext } from "./FirebaseContext";

export const FirebaseProvider = ({ children }) => {
  return (
    <FirebaseContext.Provider value={{ signupWithEmailAndPassword, signinWithGoogle, loginWithEmailAndPassword, addUser, getUserData, getUserDataByEmail }}>
      {children}
    </FirebaseContext.Provider>
  );
};