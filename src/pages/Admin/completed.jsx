import React, { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../../backend/firebase";
import "./bookings.css";

export default function Completed() {
  const [bookings, setBookings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bookingsRef = ref(db, "bookings");

    const unsubscribe = onValue(bookingsRef, (snapshot) => {
      const data = snapshot.val();
      setBookings(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <p>Loading bookings...</p>;
  }

  if (!bookings || Object.keys(bookings).length === 0) {
    return <p className="no-bookings">No bookings found.</p>;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sortedBookings = Object.entries(bookings)
    .filter(([, booking]) => new Date(booking.date) < today) // Only past events
    .sort(([, a], [, b]) => new Date(a.date) - new Date(b.date));

  if (sortedBookings.length === 0) {
    return <p className="no-bookings">No completed bookings found.</p>;
  }

  return (
    <div id="booking-container">
      <div className="count-banner">
        Total Completed: <span>{sortedBookings.length}</span>
      </div>
      <div className="booking-cards-wrapper">
        {sortedBookings.map(([dateKey, booking], index) => (
          <div key={dateKey} className="booking-card">
            <div className="booking-header">
              <span className="booking-serial">#{index + 1}</span>
              <span className="booking-date">📅 {booking.date}</span>
              <span className="booking-time">🕐 {booking.time}</span>
            </div>
            <div className="booking-body">
              {booking.functionName && <p><strong>Function:</strong> {booking.functionName}</p>}
              <p><strong>Name:</strong> {booking.name}</p>
              <p><strong>Phone:</strong> {booking.phone}</p>
              <p><strong>Address:</strong> {booking.address}</p>
              <p className="booking-meta">
                Booked On: {new Date(booking.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}