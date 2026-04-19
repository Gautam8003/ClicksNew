import React, { useState } from "react";
import "./bookform.css";
import { book } from "../../backend/services/auth.js";

export default function BookForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setError("");

    if (!name || !date || !phone) {
      setError("Please fill all the fields");
      return;
    }

    setLoading(true);

    book(name, date, phone)
      .then(() => {
        alert("Booked successfully!");
        // ✅ reset fields after booking
        setName("");
        setDate("");
        setPhone("");
      })
      .catch((err) => {
        setError(err.message); // ✅ show inline instead of alert
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="book-container">
      <div className="book-form">
        <input
          type="text"
          placeholder="Name"
          className="input"
          value={name}              // ✅ controlled input — enables reset
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="date"
          placeholder="Date"
          className="input"
          value={date}              // ✅ controlled input
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="number"
          placeholder="Phone Number"
          className="input"
          value={phone}             // ✅ controlled input
          onChange={(e) => setPhone(e.target.value)}
        />

        {/* ✅ inline error message */}
        {error && <p className="error-text">{error}</p>}

        <div>
          <button
            type="button"
            className="button"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Booking..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}