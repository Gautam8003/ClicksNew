import React, { useState, useEffect } from "react";
import { ref, onValue, set } from "firebase/database";
import { db } from "../../../backend/firebase";
import "./mediamanager.css";

const STANDARD_PHOTOS = [
  "/photos/Wedding.jpg",
  "/photos/wedding.png",
  "/photos/birthday.jpg",
  "/photos/birthdays.jpg",
  "/photos/maternity.jpg",
  "/photos/travel.jpg",
];

const DEFAULT_PHOTOGRID = [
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

const DEFAULT_BOOKGRID = [
  { src: "/photos/wedding.png", title: "Wedding" },
  { src: "/photos/birthdays.jpg", title: "Birthday" },
  { src: "/photos/maternity.jpg", title: "Maternity" },
  { src: "/photos/travel.jpg", title: "Travel" }
];

export default function MediaManager() {
  const [photoGrid, setPhotoGrid] = useState([]);
  const [bookGrid, setBookGrid] = useState([]);
  const [activeTab, setActiveTab] = useState("photogrid");

  // Inputs for Adding to Photogrid
  const [pgSrc, setPgSrc] = useState("");
  const [pgTitle, setPgTitle] = useState("");

  // Inputs for Adding to Bookgrid
  const [bgSrc, setBgSrc] = useState("");
  const [bgTitle, setBgTitle] = useState("");

  // Handle local device image upload (convert to Base64)
  const handleFileChange = (e, setSrc) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSrc(reader.result); // Base64 encoding
      };
      reader.readAsDataURL(file);
    }
  };

  // Load grids from database
  useEffect(() => {
    const pgRef = ref(db, "site_settings/photogrid");
    const unsubPg = onValue(pgRef, (snap) => {
      const val = snap.val();
      if (val) {
        setPhotoGrid(Array.isArray(val) ? val : Object.values(val));
      } else {
        setPhotoGrid(DEFAULT_PHOTOGRID);
      }
    });

    const bgRef = ref(db, "site_settings/bookgrid");
    const unsubBg = onValue(bgRef, (snap) => {
      const val = snap.val();
      if (val) {
        setBookGrid(Array.isArray(val) ? val : Object.values(val));
      } else {
        setBookGrid(DEFAULT_BOOKGRID);
      }
    });

    return () => {
      unsubPg();
      unsubBg();
    };
  }, []);

  // Update Photogrid in Firebase
  const updateFirebasePg = (updatedList) => {
    set(ref(db, "site_settings/photogrid"), updatedList)
      .catch((err) => alert("Failed to save to database: " + err.message));
  };

  // Update Bookgrid in Firebase
  const updateFirebaseBg = (updatedList) => {
    set(ref(db, "site_settings/bookgrid"), updatedList)
      .catch((err) => alert("Failed to save to database: " + err.message));
  };

  // Add Photogrid Image
  const handleAddPg = () => {
    if (!pgSrc) {
      alert("Please specify or select an image URL");
      return;
    }
    const newImg = { src: pgSrc, title: pgTitle || "Clicks" };
    const updated = [...photoGrid, newImg];
    setPhotoGrid(updated);
    updateFirebasePg(updated);
    setPgSrc("");
    setPgTitle("");
  };

  // Delete Photogrid Image
  const handleDeletePg = (indexToDelete) => {
    const updated = photoGrid.filter((_, i) => i !== indexToDelete);
    setPhotoGrid(updated);
    updateFirebasePg(updated);
  };

  // Reset Photogrid
  const handleResetPg = () => {
    if (window.confirm("Are you sure you want to reset the Home Photogrid to standard photos?")) {
      setPhotoGrid(DEFAULT_PHOTOGRID);
      updateFirebasePg(DEFAULT_PHOTOGRID);
    }
  };

  // Add Bookgrid Category Card
  const handleAddBg = () => {
    if (!bgSrc || !bgTitle) {
      alert("Please specify both Title and Image URL");
      return;
    }
    const newCard = { src: bgSrc, title: bgTitle };
    const updated = [...bookGrid, newCard];
    setBookGrid(updated);
    updateFirebaseBg(updated);
    setBgSrc("");
    setBgTitle("");
  };

  // Delete Bookgrid Category Card
  const handleDeleteBg = (indexToDelete) => {
    const updated = bookGrid.filter((_, i) => i !== indexToDelete);
    setBookGrid(updated);
    updateFirebaseBg(updated);
  };

  // Reset Bookgrid
  const handleResetBg = () => {
    if (window.confirm("Are you sure you want to reset the Booking Grid cards to default categories?")) {
      setBookGrid(DEFAULT_BOOKGRID);
      updateFirebaseBg(DEFAULT_BOOKGRID);
    }
  };

  return (
    <div className="media-manager-box">
      <div className="tab-buttons">
        <button
          className={`tab-btn ${activeTab === "photogrid" ? "active" : ""}`}
          onClick={() => setActiveTab("photogrid")}
        >
          Home Photogrid
        </button>
        <button
          className={`tab-btn ${activeTab === "bookgrid" ? "active" : ""}`}
          onClick={() => setActiveTab("bookgrid")}
        >
          Book Cards Grid
        </button>
      </div>

      {/* ─── HOME PHOTOGRID PANEL ─── */}
      {activeTab === "photogrid" && (
        <div className="manager-section animate-fade">
          <div className="section-header">
            <h3>Home Landing Photogrid ({photoGrid.length} items)</h3>
            <button className="reset-btn" onClick={handleResetPg}>Reset to Defaults</button>
          </div>

          <div className="add-item-form">
            <h4>Add New Image to Photogrid</h4>
            <div className="form-row">
              <input
                type="text"
                placeholder="Image Title (e.g. Wedding, Candid)"
                value={pgTitle}
                onChange={(e) => setPgTitle(e.target.value)}
                className="manager-input"
              />
              <input
                type="text"
                placeholder="Image URL or Base64 data"
                value={pgSrc}
                onChange={(e) => setPgSrc(e.target.value)}
                className="manager-input"
              />
              <div className="file-upload-container">
                <input
                  type="file"
                  accept="image/*"
                  id="pg-file-input"
                  className="file-input-hidden"
                  onChange={(e) => handleFileChange(e, setPgSrc)}
                />
                <label htmlFor="pg-file-input" className="file-label-btn">
                  📁 Choose Local Photo
                </label>
              </div>
              <button className="add-btn" onClick={handleAddPg}>Add Photo</button>
            </div>
            
            <div className="quick-select">
              <span>Quick Select Local Photos:</span>
              <div className="quick-options">
                {STANDARD_PHOTOS.map((path) => (
                  <button
                    key={path}
                    className={`quick-path-btn ${pgSrc === path ? "selected" : ""}`}
                    onClick={() => setPgSrc(path)}
                  >
                    {path.replace("/photos/", "")}
                  </button>
                ))}
              </div>
            </div>
            {pgSrc && (
              <div className="live-preview-box">
                <span>Live Preview:</span>
                <img src={pgSrc} alt="Preview" onError={(e) => e.target.style.display = "none"} />
              </div>
            )}
          </div>

          <div className="grid-preview">
            {photoGrid.map((img, index) => (
              <div className="manager-card" key={index}>
                <img src={img.src} alt={img.title} />
                <div className="card-info">
                  <span className="card-title">{img.title}</span>
                  <span className="card-path">{img.src}</span>
                </div>
                <button className="delete-card-btn" onClick={() => handleDeletePg(index)}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── BOOK CARDS GRID PANEL ─── */}
      {activeTab === "bookgrid" && (
        <div className="manager-section animate-fade">
          <div className="section-header">
            <h3>Booking Categories Grid ({bookGrid.length} cards)</h3>
            <button className="reset-btn" onClick={handleResetBg}>Reset to Defaults</button>
          </div>

          <div className="add-item-form">
            <h4>Add New Category Card</h4>
            <div className="form-row">
              <input
                type="text"
                placeholder="Category Title (e.g., Maternity, Commercial)"
                value={bgTitle}
                onChange={(e) => setBgTitle(e.target.value)}
                className="manager-input"
              />
              <input
                type="text"
                placeholder="Card Image URL or Base64 data"
                value={bgSrc}
                onChange={(e) => setBgSrc(e.target.value)}
                className="manager-input"
              />
              <div className="file-upload-container">
                <input
                  type="file"
                  accept="image/*"
                  id="bg-file-input"
                  className="file-input-hidden"
                  onChange={(e) => handleFileChange(e, setBgSrc)}
                />
                <label htmlFor="bg-file-input" className="file-label-btn">
                  📁 Choose Local Photo
                </label>
              </div>
              <button className="add-btn" onClick={handleAddBg}>Add Card</button>
            </div>

            <div className="quick-select">
              <span>Quick Select Local Photos:</span>
              <div className="quick-options">
                {STANDARD_PHOTOS.map((path) => (
                  <button
                    key={path}
                    className={`quick-path-btn ${bgSrc === path ? "selected" : ""}`}
                    onClick={() => setBgSrc(path)}
                  >
                    {path.replace("/photos/", "")}
                  </button>
                ))}
              </div>
            </div>
            {bgSrc && (
              <div className="live-preview-box">
                <span>Live Preview:</span>
                <img src={bgSrc} alt="Preview" />
              </div>
            )}
          </div>

          <div className="grid-preview">
            {bookGrid.map((img, index) => (
              <div className="manager-card" key={index}>
                <img src={img.src} alt={img.title} />
                <div className="card-info">
                  <span className="card-title">{img.title}</span>
                  <span className="card-path">{img.src}</span>
                </div>
                <button className="delete-card-btn" onClick={() => handleDeleteBg(index)}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
