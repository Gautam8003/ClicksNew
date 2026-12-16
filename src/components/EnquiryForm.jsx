import React, { useState } from "react";
import { contact } from "../../backend/services/auth.js";

/**
 * Shared enquiry form used by both the Contact modal and Homepage Contact section.
 */
export default function EnquiryForm({
  className = "",
  inputClassName = "",
  buttonClassName = "",
  heading,
  onSuccess,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !query.trim()) {
      alert("Please fill all the fields");
      return;
    }

    setSubmitting(true);
    contact(name.trim(), email.trim(), query.trim())
      .then(() => {
        alert("Thank you! Your enquiry has been received.");
        setName("");
        setEmail("");
        setQuery("");
        onSuccess?.();
      })
      .catch((err) => {
        alert(err.message);
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  return (
    <form className={className} onSubmit={handleSubmit}>
      {heading ? <h3>{heading}</h3> : null}
      <input
        type="text"
        placeholder="Your Name"
        className={inputClassName}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email Address"
        className={inputClassName}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <textarea
        rows={4}
        placeholder="Tell us about your occasion, state/region, and dates"
        className={inputClassName}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className={buttonClassName} disabled={submitting}>
        {submitting ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
