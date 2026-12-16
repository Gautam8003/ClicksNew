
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
