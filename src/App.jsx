import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Book from "./pages/book";
import About from "./pages/about";
import BookForm from "./pages/bookform";
import Home from "./pages/home";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Contact from "./components/contact";
import Login from "./components/login";
import Sign from "./components/sign";

export default function App() {
  const [openContact, setOpenContact] = useState(false);
       const [openLogin, setOpenLogin]= useState (false);
    const [openSign, setOpenSign]= useState (false);
  return (
    <>
      <Navbar onContactClick={() => setOpenContact(true)} 
         onLoginClick={()=> setOpenLogin(true)}
         onSignClick={()=>setOpenSign(true)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/about" element={<About />} />
        <Route path="/bookform" element={<BookForm/>}/>
      </Routes>

      <Contact open={openContact} onClose={() => setOpenContact(false)}>
        <h2>Contact Us</h2>
      </Contact>

      <Login open={openLogin} onClose={()=> setOpenLogin(false)}>
        <h2>LoginIn</h2>
      </Login>

      <Sign open={openSign} onClose={()=>setOpenSign(false)}>
        <h2>SignIn</h2>
      </Sign>

      <Footer />
    </>
  );
}
