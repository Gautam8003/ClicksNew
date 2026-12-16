import React from "react";
import "./bookgrid.css";
import { Link } from "react-router-dom";

export default function BookGrid() {
    const images = [
        { src: "/photos/wedding.png", title: "" },
        { src: "/photos/birthdays.jpg",title : ""}
    ];



    return (
        <div className="book-grid-container">
            <div className="book-grid">
                {images.map((image, index) => (
                    <div className="book-item" key={index}>
                        <Link to={`/bookform`}>
                            <img src={image.src} alt={image.title}  />
                            <div className="overlay">{image.title}</div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}