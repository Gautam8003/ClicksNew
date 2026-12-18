import React, { Suspense, lazy, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/home";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Contact from "./components/contact";

const About = lazy(() => import("./pages/about"));

export default function App() {
  const [openContact, setOpenContact] = useState(false);

  return (
    <>
      <Navbar onContactClick={() => setOpenContact(true)} />

      <Suspense fallback={null}>
        <Routes>
          <Route
            path="/"
            element={<Home onContactClick={() => setOpenContact(true)} />}
          />
          <Route
            path="/about"
            element={<About onContactClick={() => setOpenContact(true)} />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      <Contact open={openContact} onClose={() => setOpenContact(false)}>
        <h2>Contact ClicksNew</h2>
      </Contact>

      <Footer onContactClick={() => setOpenContact(true)} />
    </>
  );
}
