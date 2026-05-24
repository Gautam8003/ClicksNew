import React, { useState } from "react";
import "./sign.css";
import { signUp } from "../../../backend/services/auth.js";


export default function Sign({ open, onClose }) {
  if (!open) return null;

 
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    if (!email || !password || !username) {
      setError("Please fill all fields");
      return;
    }

    try {
      const result = await signUp(email, password, username);
      if (result?.status === "partial-success") {
        alert(result.message);
      } else {
        alert("Signup successful! Check your email to verify your account.");
      }
      onClose(); // close modal
    } catch (err) {
      setError(err.message);
    }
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

          {error && <p className="error-text">{error}</p>}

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