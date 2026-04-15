import React, { useState } from "react";
import "./login.css";
import { login } from "../../backend/services/auth";

export default function Login({ open, onClose }) {
  if (!open) return null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  

  const handleLogin = async () => {
    try {
      const user = await login(email, password);
      alert("Login successful ");

      console.log("User:", user);

      // 👉 close modal after login
      onClose();

      // 👉 optional redirect
      // window.location.href = "/dashboard";

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-box" onClick={(e) => e.stopPropagation()}>
        <div className="login-content">

          {/*  EMAIL */}
          <input
            type="email"
            placeholder="Enter your Email"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* ✅ PASSWORD */}
          <input
            type="password"
            placeholder="Enter the password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="button">
            <button type="button" onClick={handleLogin}>
              Submit
            </button>
          </div>

        </div>

        <button className="close-btn" onClick={onClose}>x</button>
      </div>
    </div>
  );
}