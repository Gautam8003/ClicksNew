import React, { useEffect } from "react";
import "./contact.css";
import EnquiryForm from "./EnquiryForm.jsx";

/**
 * Contact modal that closes on outside backdrop click or Escape key.
 */
export default function Contact({ open, onClose, children }) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="contact-overlay" onClick={onClose}>
      <div
        className="contactbox"
        role="dialog"
        aria-modal="true"
        aria-label="Contact ClicksNew"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="contactbox-header">
          <p className="contactbox-kicker">ClicksNew Studio</p>
          {children}
          <p className="contactbox-sub">
            Fill in your details below and choose Gmail or WhatsApp to send.
          </p>
        </div>
        <EnquiryForm
          className="contact-modal-form"
          inputClassName="input"
        />
      </div>
    </div>
  );
}
