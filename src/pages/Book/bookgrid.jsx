import React, { useState, useEffect } from "react";
import "./bookgrid.css";
import { Link, useNavigate } from "react-router-dom";
import { ref, onValue } from "firebase/database";
import { auth, db } from "../../../backend/firebase";

const DEFAULT_CATEGORIES = [
  { src: "/photos/wedding.png", title: "Wedding" },
  { src: "/photos/birthdays.jpg", title: "Birthday" },
  { src: "/photos/maternity.jpg", title: "Maternity" },
  { src: "/photos/travel.jpg", title: "Travel" }
];

export default function BookGrid() {
  const navigate = useNavigate();
  const [images, setImages] = useState(DEFAULT_CATEGORIES);

  useEffect(() => {
    const gridRef = ref(db, "site_settings/bookgrid");
    const unsubscribe = onValue(gridRef, (snapshot) => {
      const data = snapshot.val();
      if (data && Array.isArray(data)) {
        setImages(data);
      } else if (data && typeof data === "object") {
        setImages(Object.values(data));
      } else {
        setImages(DEFAULT_CATEGORIES);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleImageClick = (e) => {
    const user = auth.currentUser; // ✅ directly read current user from Firebase

    if (!user || !user.emailVerified) {
      e.preventDefault();          // stop Link navigation
      alert("Please login to book");
    }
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