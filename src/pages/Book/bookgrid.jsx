import React from "react";
import "./bookgrid.css";
import { Link, useNavigate } from "react-router-dom";  // add useNavigate
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../backend/firebase";          // adjust path

export default function BookGrid() {
  const navigate = useNavigate();

  const images = [
    { src: "/photos/wedding.png", title: "Wedding" },
    { src: "/photos/birthdays.jpg", title: "Birthday" },
    { src: "/photos/maternity.jpg", title: "Maternity" },
    { src: "/photos/travel.jpg", title: "Travel" }
  ];

  const handleImageClick = (e) => {
    const user = auth.currentUser; // ✅ directly read current user from Firebase

    if (!user || !user.emailVerified) {
      e.preventDefault();          // stop Link navigation
      alert("Please login to book");
    }
    // if logged in — Link navigates to /bookform normally ✅
  };

  return (
    <div className="book-grid-container">
      <div className="book-grid">
        {images.map((image, index) => (
          <div className="book-item" key={index}>
            <Link to="/bookform" state={{ functionName: image.title }} onClick={handleImageClick}>
              <img src={image.src} alt={image.title} />
              <div className="overlay">{image.title}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}