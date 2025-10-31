// src/components/auth/SignOutBtn.jsx
import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../services/firebase";

export default function SignOutBtn() {
  const handle = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Sign out error", e);
    }
  };
  return <button onClick={handle}>Sign out</button>;
}
