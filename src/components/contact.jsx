import React from "react";
import "./contact.css";
import EnquiryForm from "./EnquiryForm.jsx";

/**
 * Contact modal preserving Firebase enquiry submission.
 */
export default function Contact({ open, onClose, children }) {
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
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close contact dialog"
        >
          ✕
        </button>
        {children}
        <EnquiryForm
          className="contact-modal-form"
          inputClassName="input"
          buttonClassName="button"
          onSuccess={onClose}
        />
      </div>
    </div>
  );
}
