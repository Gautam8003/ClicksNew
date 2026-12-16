import React, { useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Home from "./pages/home";
import About from "./pages/about";
import ManageMedia from "./pages/ManageMedia";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Contact from "./components/contact";
import { MediaProvider } from "./context/MediaContext";

export default function App() {
  const [openContact, setOpenContact] = useState(false);
  const location = useLocation();
  const isManageRoute = location.pathname === "/manage-media";

  return (
    <MediaProvider>
      {/* 1. Navbar (hidden on private /manage-media route) */}
      {!isManageRoute && (
        <Navbar onContactClick={() => setOpenContact(true)} />
      )}

      {/* Website Pages */}
      <Routes>
        <Route
          path="/"
          element={<Home onContactClick={() => setOpenContact(true)} />}
        />
        <Route
          path="/about"
          element={<About onContactClick={() => setOpenContact(true)} />}
        />
        <Route path="/manage-media" element={<ManageMedia />} />

        {/* Redirect unknown routes to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Contact Modal */}
      {!isManageRoute && (
        <Contact open={openContact} onClose={() => setOpenContact(false)}>
          <h2>Contact ClicksNew</h2>
        </Contact>
      )}

      {/* 9. Footer (hidden on private /manage-media route) */}
      {!isManageRoute && (
        <Footer onContactClick={() => setOpenContact(true)} />
      )}
    </MediaProvider>
  );
}
