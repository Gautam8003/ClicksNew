import React, { useState } from "react";
import "./login.css";
import { login } from "../../backend/services/auth";

export default function Login({ open, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  if (!open) return null;

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    const result = await login(email, password); // ✅ no try/catch, login never throws

    setLoading(false);

    if (result.status === "success") {
      alert("Login successful");
      console.log("User:", result.user); // ✅ access result.user, not result
      onClose();
    } else {
      setError(result.message); // ✅ show the actual error to the user
    }
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-box" onClick={(e) => e.stopPropagation()}>
        <div className="login-content">

          <input
            type="email"
            placeholder="Enter your Email"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter the password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* ✅ Error message shown inline */}
          {error && <p className="error-text">{error}</p>}

          <div className="button">
            <button type="button" onClick={handleLogin} disabled={loading}>
              {loading ? "Logging in..." : "Submit"}
            </button>
          </div>

        </div>

        <button className="close-btn" onClick={onClose}>x</button>
      </div>
    </div>
  );
}