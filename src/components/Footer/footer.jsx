import React from "react";
import "./footer.css";

export default function Footer(){
    return(
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-left">
                    <svg className="loc-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M12 2C8.686 2 6 4.686 6 8c0 5.25 6 12 6 12s6-6.75 6-12c0-3.314-2.686-6-6-6zm0 8.5A2.5 2.5 0 1 1 12 5.5a2.5 2.5 0 0 1 0 5z"/>
                    </svg>
                    <span className="location-text">Ulundurpet</span>
                </div>

                <p className="footer-copy">© 2025 clicks. All rights reserved</p>
            </div>
        </footer>
    );
}