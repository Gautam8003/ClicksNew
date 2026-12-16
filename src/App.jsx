import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/home";
import About from "./pages/about";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Contact from "./components/contact";

export default function App() {
  const [openContact, setOpenContact] = useState(false);

  return (
    <>
      {/* 1. Navbar */}
      <Navbar onContactClick={() => setOpenContact(true)} />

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

        {/* Redirect unknown routes to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Contact Modal */}
      <Contact open={openContact} onClose={() => setOpenContact(false)}>
        <h2>Contact ClicksNew</h2>
      </Contact>

      {/* 9. Footer */}
      <Footer onContactClick={() => setOpenContact(true)} />
    </>
  );
}
