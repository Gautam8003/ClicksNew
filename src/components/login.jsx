import React, { useState } from "react";
import "./login.css";
import { login } from "../../backend/services/auth";
import { useNavigate } from "react-router-dom";

export default function Login({ open, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const ADMIN_EMAIL = "gowthamsaravanan8003@gmail.com";

  if (!open) return null;

  const handleLogin = async () => {
    setError("");

    // Basic empty field check
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.status === "success") {
      if (result.user.email === ADMIN_EMAIL) {
        localStorage.setItem("isAdmin", "true");
        onClose();
        navigate("/admin");
      } else {
        onClose();
        // normal user flow — navigate wherever non-admin users should go
        navigate("/#");
      }
    } else {
      setError(result.message);
    }
  };

  // Allow Enter key to submit
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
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
            onKeyDown={handleKeyDown}
            autoComplete="email"
          />

          <input
            type="password"
            placeholder="Enter the password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="current-password"
          />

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