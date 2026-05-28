import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../../backend/services/auth.js";
import Bookings from "./bookings.jsx";
import Contacts from "./contacts.jsx";
import Users from "./users.jsx";
import Completed from "./completed.jsx";
import MediaManager from "./mediamanager.jsx";
import './admin.css';

export default function Admin({ onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("isAdmin") !== "true") {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const result = await logout();
      if (result.status === "success") {
        onLogout();
        navigate("/", { replace: true });
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="admin-container">

      <div className="admin-section">
        <p>Admin Control</p>
        <button type="button" onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="admin-box">
        <div className="bookings">
          <p>Bookings</p>
          <Bookings/>
        </div>
        <div className="contacts">
          <p>Contacts</p>
          <Contacts/>
        </div>
        <div className="users">
          <p>Users</p>
          <Users/>
        </div>
        <div className="completed">
          <p>Completed</p>
          <Completed/>
        </div>
      </div>

      <div className="admin-media-section">
        <h2 className="media-section-title">Manage Website Photos</h2>
        <MediaManager />
      </div>
    </div>
  );
}