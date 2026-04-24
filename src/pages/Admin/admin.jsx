import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../../backend/services/auth.js";
import './admin.css';

export default function Admin() {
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
        onLogout();                   // ← calls App's handleLogout (clears localStorage + setIsAdmin(false))
        navigate('/', { replace: true });
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };


  return (
    <div className="admin-container">
      <div className="admin-section">
        <p>Admin Control</p>
      </div>
    </div>
  );
}