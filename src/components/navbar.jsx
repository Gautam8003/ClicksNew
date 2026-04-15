import React from "react";
import "./navbar.css";
import { Link } from "react-router-dom";

export default function Navbar({ onContactClick,onLoginClick,onSignClick }) {   
    return (
        <nav className="navbar">
            <div className="nav-logo" >
                <Link to={"/"} >clicks</Link>
            </div>

            <div className="rightside">
                <ul className="nav-links">
                    <li><Link to="/book">Book</Link></li>

                    <li>
                        <button 
                            className="contact-button" 
                            onClick={onContactClick}   
                        >
                            Contact
                        </button>
                    </li>

                    <li><Link to="/about">About</Link></li>
                </ul>

                <div className="nav-buttons">
                    <button className="login" onClick={onLoginClick}>Login</button>
                    <button className="signin" onClick={onSignClick}>SignIn</button>
                </div>
            </div>
        </nav>
    );
}
