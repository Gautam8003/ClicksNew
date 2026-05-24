import React, { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../../backend/firebase";
import "./photogrid.css";

const DEFAULT_PHOTOS = [
  { src: "/photos/maternity.jpg", title: "Maternity" },
  { src: "/photos/birthday.jpg", title: "Birthday" },
  { src: "/photos/travel.jpg", title: "Travel" },
  { src: "/photos/Wedding.jpg", title: "Wedding" },
  { src: "/photos/maternity.jpg", title: "Maternity" },
  { src: "/photos/birthday.jpg", title: "Birthday" },
  { src: "/photos/travel.jpg", title: "Travel" },
  { src: "/photos/Wedding.jpg", title: "Wedding" },
  { src: "/photos/maternity.jpg", title: "Maternity" },
  { src: "/photos/birthday.jpg", title: "Birthday" },
  { src: "/photos/travel.jpg", title: "Travel" },
  { src: "/photos/Wedding.jpg", title: "Wedding" },   
  { src: "/photos/maternity.jpg", title: "Maternity" },
  { src: "/photos/birthday.jpg", title: "Birthday" },
  { src: "/photos/travel.jpg", title: "Travel" },
  { src: "/photos/Wedding.jpg", title: "Wedding" },
];

export default function Photogrid() {
  const [photos, setPhotos] = useState(DEFAULT_PHOTOS);

  useEffect(() => {
    const gridRef = ref(db, "site_settings/photogrid");
    const unsubscribe = onValue(gridRef, (snapshot) => {
      const data = snapshot.val();
      if (data && Array.isArray(data)) {
        setPhotos(data);
      } else if (data && typeof data === "object") {
        // Handle object formats if saved as key-value pairs
        setPhotos(Object.values(data));
      } else {
        setPhotos(DEFAULT_PHOTOS);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="photo-grid-container">
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <div className="photo-item" key={index}>
            <img src={photo.src} alt={photo.title || "Photo"} />
            <div className="overlay">{photo.title || "Clicks"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}