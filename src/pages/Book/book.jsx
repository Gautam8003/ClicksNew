import React from "react";
import "./book.css";
import { Link } from "react-router-dom";
import BookGrid from "../../pages/Book/bookgrid";

export default function Book() {
    return (
        <div className="book-container">
            <div className="book-section">
                <p>Book your date </p>
            </div>
            <BookGrid/>
        </div>  
    );
}