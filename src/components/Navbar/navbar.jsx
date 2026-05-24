import React, { useState, useEffect } from "react";
import "./navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../backend/firebase";
import { logout } from "../../../backend/services/auth";
import { Navigate } from "react-router-dom";

export default function Navbar({ onContactClick, onLoginClick, onSignClick, isAdmin, onLogout }) {

  const [currentUser, setCurrentUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false); // 
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.emailVerified) {
        setCurrentUser(user);
      } else {
        setCurrentUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

const handleLogout = async () => {
  const result = await logout();
  if (result.status === "success") {
    setCurrentUser(null);
    if (onLogout) {
      onLogout();
    } else {
      localStorage.removeItem("isAdmin");
    }
    navigate('/', { replace: true });
  }
};

  const handleBookClick = (e) => {
    if (!currentUser) {
      e.preventDefault();
      onLoginClick();
      return;
    }
    setMenuOpen(false); // close menu after click
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to={"/"}>ClicksNew</Link>
      </div>

      {/* ✅ Hamburger icon — only visible on mobile */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`rightside ${menuOpen ? "open" : ""}`}>
        <ul className="nav-links">
          {isAdmin && (
            <li>
              <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>
            </li>
          )}
          <li>
            <Link to="/book" onClick={handleBookClick}>Book</Link>
          </li>
          <li>
            <button className="contact-button" onClick={() => { onContactClick(); setMenuOpen(false); }}>
              Contact
            </button>
          </li>
          <li>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          </li>
        </ul>

        <div className="nav-buttons">
          {currentUser ? (
            <button className="login" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <button className="login" onClick={() => { onLoginClick(); setMenuOpen(false); }}>Login</button>
    
              <button className="signin" onClick={() => { onSignClick(); setMenuOpen(false); }}>SignIn</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}