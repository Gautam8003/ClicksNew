import React, { useState } from "react";
import "./sign.css";
import { signUp } from "../../../backend/services/auth.js";


export default function Sign({ open, onClose }) {
  if (!open) return null;

 
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!email || !password || !username) {
      alert("Please fill all fields");
      return;
    }

    signUp(email, password, username)
      .then(() => {
        alert("Signup successful!");
        onClose(); // close modal
      })
      .catch((err) => {
        alert(err.message);
      });
  };

  return (
    <div className="sign-overlay" onClick={onClose}>
      <div className="sign-box" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>x</button>

        <div className="sign-content">
          {/* Username */}
          <input
            type="text"
            placeholder="Enter your Name"
            className="input-field"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Enter your Email"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter your password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="button">
            <button type="button" onClick={handleSubmit}>
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}