
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar/navbar";
import Home from "./pages/Home/home";
import About from "./pages/About/about";

import Footer from "./components/Footer/footer";
import Contact from "./components/Navbar/contact";

export default function App() {
  const [openContact, setOpenContact] = useState(false);

  return (
    <>
      {/* Navigation */}
      <Navbar
        onContactClick={() => setOpenContact(true)}
      />

      {/* Website Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Redirect unknown routes to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Contact Modal */}
      <Contact
        open={openContact}
        onClose={() => setOpenContact(false)}
      >
        <h2>Contact Us</h2>
      </Contact>

      {/* Footer */}
      <Footer />
    </>
  );
}
