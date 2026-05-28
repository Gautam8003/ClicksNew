import React, { useState } from "react";
import "./contact.css";
import {contact} from "../../../backend/services/auth.js"

export default function Contact({ open, onClose, children }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [query, setQuery] = useState("");

    if (!open) return null;

    const handleSubmit = () => {
    if (!name || !email || !query) {
        alert("Please fill all the fields");
        return;
    }

    contact(name, email, query)
        .then(() => {
            alert("Query Processed");
            onClose();

            setName("");
            setEmail("");
            setQuery("");
        })
        .catch((err) => {
            alert(err.message);
        });
};
    return (
        <div className="contact-overlay" onClick={onClose}>
            <div className="contactbox" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>x</button>
                {children}
                <input type="text" placeholder="Name" className="input" value={name} onChange={(e)=>setName(e.target.value)}></input>
                <input type="email" placeholder="Email" className="input" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
                <input type="text" placeholder="Query" className="input" value={query} onChange={(e)=>setQuery(e.target.value)}></input>
                <div className="button">
                    <button type="button" onClick={handleSubmit}>Submit</button>
                </div>
            </div>
        </div>
    );
}

