import { createContext, useContext, useEffect, useState } from "react";

import { auth, db } from "../firebase/config";

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { doc, getDoc } from "firebase/firestore";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {

      if (currentUser) {

        setUser(currentUser);

        const userRef = doc(db, "users", currentUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          setRole(userSnap.data().role);
        }

      } else {

        setUser(null);
        setRole(null);

      }

      setLoading(false);

    });

    return () => unsubscribe();

  }, []);

  const login = async (email, password) => {

    const result = await signInWithEmailAndPassword(auth, email, password);

    const uid = result.user.uid;

    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      setRole(userSnap.data().role);
    }

  };

  const logout = async () => {
    await signOut(auth);
  };

  const value = {
    user,
    role,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}