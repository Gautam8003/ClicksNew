import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./bookform.css";
import { book, listenToUserBookings } from "../../../backend/services/auth.js";

const getTomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
};

export default function BookForm() {
  const location = useLocation();
  const preselectedFunction = location.state?.functionName || "";

  const [name,          setName]         = useState("");
  const [date,          setDate]         = useState("");
  const [time,          setTime]         = useState("");
  const [phone,         setPhone]        = useState("");
  const [address,       setAddress]      = useState("");
  const [functionName,  setFunctionName] = useState(preselectedFunction);
  const [error,         setError]        = useState("");
  const [success,       setSuccess]      = useState("");
  const [loading,       setLoading]      = useState(false);
  const [prevBookings,  setPrevBookings] = useState([]); // ✅ previous bookings

  // ✅ Fetch current user's bookings in real time
  useEffect(() => {
    const unsub = listenToUserBookings(
      (data) => setPrevBookings(data),
      (err) => console.error(err)
    );
    return () => unsub(); // cleanup listener on unmount
  }, []);

  const handleSubmit = () => {
    setError("");
    setSuccess("");

    if (!name || !date || !time || !phone || !address || !functionName) {
      setError("Please fill all the fields");
      return;
    }

    setLoading(true);

    book(name, date, time, phone, address, functionName)
      .then(() => {
        setSuccess(`Booking confirmed for ${date} at ${time}!`);
        setName("");
        setDate("");
        setTime("");
        setPhone("");
        setAddress("");
        setFunctionName("");
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="bookform-container">
      <div className="bookform-box">

        {/* ───── LEFT — Booking Form ───── */}
        <div className="bookform-left">
          <h2 className="form-title">New Booking</h2>

          <input
            type="text"
            placeholder="Function Name (e.g., Wedding, Birthday)"
            className="input"
            value={functionName}
            onChange={(e) => setFunctionName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Name"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="date"
            className="input"
            value={date}
            min={getTomorrow()}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="time"
            className="input"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="input"
            value={phone}
            maxLength={10}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
          />
          <input
            type="text"
            placeholder="Address"
            className="input"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          {error   && <p className="error-text">{error}</p>}
          {success && <p className="success-text">{success}</p>}

          <button
            type="button"
            className="booknowbtn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Checking availability..." : "Book Now"}
          </button>
        </div>

        {/* ───── DIVIDER ───── */}
        <div className="bookform-divider" />

        {/* ───── RIGHT — Previous Bookings ───── */}
        <div className="bookform-right">
          <h2 className="form-title">Previous Bookings</h2>

          {prevBookings.length === 0 ? (
            <p className="no-bookings">No bookings yet.</p>
          ) : (
            <div className="booking-list">
              {prevBookings.map((b) => (
                <div key={b.id} className="booking-card">
                  {b.functionName && (
                    <div className="booking-card-row">
                      <span className="booking-label">Function</span>
                      <span className="booking-value">{b.functionName}</span>
                    </div>
                  )}
                  <div className="booking-card-row">
                    <span className="booking-label">Name</span>
                    <span className="booking-value">{b.name}</span>
                  </div>
                  <div className="booking-card-row">
                    <span className="booking-label">Date</span>
                    <span className="booking-value">{b.date}</span>
                  </div>
                  <div className="booking-card-row">
                    <span className="booking-label">Time</span>
                    <span className="booking-value">{b.time ?? "—"}</span>
                  </div>
                  <div className="booking-card-row">
                    <span className="booking-label">Phone</span>
                    <span className="booking-value">{b.phone}</span>
                  </div>
                  <div className="booking-card-row">
                    <span className="booking-label">Address</span>
                    <span className="booking-value">{b.address}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}