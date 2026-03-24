import "./CreateUser.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth, db } from "../../firebase/config";

import {
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

export default function CreateUser() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");

  const handleCreateUser = async (e) => {
    e.preventDefault();

    try {

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const newUser = userCredential.user;

      await setDoc(doc(db, "users", newUser.uid), {
        email,
        role,
        createdAt: serverTimestamp()
      });

      alert("User created succesfully. Login again...");

      await signOut(auth);

      navigate("/");

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="create-page">
      <div className="create-card">
        <h1>~ CREATE USER ~</h1>

        <form onSubmit={handleCreateUser}>
          <input
            className="create-input"
            type="email"
            placeholder=" Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="create-password-container">
            <input
              className="create-input"
              type={showPassword ? "text" : "password"}
              placeholder=" Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="create-toggle"
              onClick={() => setShowPassword(prev => !prev)}
            >
              <img src="/iconShowPW.png" className="create-icon" />
            </button>
          </div>

          <select
            className="create-input"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button className="create-btn">
            Create
          </button>
        </form>
      </div>
    </div>
  );
}