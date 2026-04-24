import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Book from "./pages/Book/book";
import About from "./pages/About/about";
import BookForm from "./pages/Book/bookform";
import Home from "./pages/Home/home";
import Navbar from "./components/Navbar/navbar";
import Footer from "./components/Footer/footer";
import Contact from "./components/Navbar/contact";
import Login from "./components/Navbar/login";
import Sign from "./components/Navbar/sign";
import Admin from "./pages/Admin/admin";

function ProtectedRoute({ children, isAdmin }) {
  return isAdmin ? children : <Navigate to="/" replace />;
}

export default function App() {
  const [openContact, setOpenContact] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [openSign, setOpenSign] = useState(false);
  const [isAdmin, setIsAdmin] = useState(
    () => localStorage.getItem("isAdmin") === "true" // reads once on mount
  );

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    setIsAdmin(false); // triggers re-render → ProtectedRoute redirects immediately
  };

  return (
    <>
      <Navbar
        onContactClick={() => setOpenContact(true)}
        onLoginClick={() => setOpenLogin(true)}
        onSignClick={() => setOpenSign(true)}
        onLogout={handleLogout}      // ← pass down to Navbar
        isAdmin={isAdmin}            // ← lets Navbar show/hide logout button
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/about" element={<About />} />
        <Route path="/bookform" element={<BookForm />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute isAdmin={isAdmin}>
              <Admin onLogout={handleLogout} /> {/* ← pass to Admin too */}
            </ProtectedRoute>
          }
        />
      </Routes>

      <Contact open={openContact} onClose={() => setOpenContact(false)}>
        <h2>Contact Us</h2>
      </Contact>

      <Login
        open={openLogin}
        onClose={() => setOpenLogin(false)}
        onLoginSuccess={() => setIsAdmin(true)} // ← call this after successful admin login
      >
        <h2>Login</h2>
      </Login>

      <Sign open={openSign} onClose={() => setOpenSign(false)}>
        <h2>Sign Up</h2>
      </Sign>

      <Footer />
    </>
  );
}