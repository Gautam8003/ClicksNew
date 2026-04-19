import React, { useState, useEffect } from "react";
import "./navbar.css";
import { Link } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../backend/firebase"; // adjust path to your firebase config
import { logout } from "../../backend/services/auth";

export default function Navbar({ onContactClick, onLoginClick, onSignClick }) {

  const [currentUser, setCurrentUser] = useState(null);

  // Watches Firebase auth state automatically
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
    }
  };

  // Add this function after handleLogout
const handleBookClick = (e) => {
  if (!currentUser) {
    e.preventDefault();
    alert("Please login to access the Book page");
  }
};


  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to={"/"}>clicks</Link>
      </div>

      <div className="rightside">
        <ul className="nav-links">
          <li><Link to="/book" id="booklink" onClick={handleBookClick}>Book</Link></li>
          <li>
            <button className="contact-button" onClick={onContactClick}>
              Contact
            </button>
          </li>
          <li><Link to="/about">About</Link></li>
        </ul>

        <div className="nav-buttons">
          {currentUser ? (
            <button className="login" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <button className="login" onClick={onLoginClick}>Login</button>
              <button className="signin" onClick={onSignClick}>SignIn</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}