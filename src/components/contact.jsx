import React, { useEffect, useRef } from "react";
import "./contact.css";
import EnquiryForm from "./EnquiryForm.jsx";

/**
 * Contact modal that locks background scroll, closes on backdrop click or Escape,
 * and offers direct Phone/Gmail links plus the studio enquiry form.
 */
export default function Contact({ open, onClose, children }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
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
        <button
          ref={closeButtonRef}
          type="button"
          className="contactbox-close"
          onClick={onClose}
          aria-label="Close contact dialog"
        >
          <span aria-hidden="true">✕</span>
        </button>

        <div className="contactbox-header">
          <p className="contactbox-kicker">ClicksNew Studio</p>
          {children}
          <p className="contactbox-sub">
            Call{" "}
            <a href="tel:+919943764202" className="contactbox-inline-link">
              +91 99437 64202
            </a>{" "}
            or email{" "}
            <a
              href="mailto:saravanastudio7@gmail.com?subject=Photography%20Enquiry%20-%20ClicksNew"
              className="contactbox-inline-link"
            >
              saravanastudio7@gmail.com
            </a>
            , or compose your enquiry below.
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
