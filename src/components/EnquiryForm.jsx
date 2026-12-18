import React, { useId, useRef, useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;
const WHATSAPP_NUMBER = "919943764202";
const STUDIO_EMAIL = "saravanastudio7@gmail.com";
const RULE_LINE_HEIGHT = 32;
const MIN_TEXTAREA_HEIGHT = RULE_LINE_HEIGHT * 2;

/**
 * Keeps only English letters and spaces, capitalizing the first letter of each word.
 */
function formatNameInput(rawValue) {
  const lettersOnly = rawValue.replace(/[^A-Za-z\s]/g, "").replace(/^\s+/, "");
  return lettersOnly.replace(
    /(^|\s)([a-z])/g,
    (_, sep, ch) => sep + ch.toUpperCase()
  );
}

/**
 * Shared physical-underlined enquiry form used by the Contact modal,
 * dynamically importing Firebase logging only upon submission.
 */
export default function EnquiryForm({
  className = "",
  inputClassName = "",
  heading,
  subtitle,
  onSuccess,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [fallbackLink, setFallbackLink] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const textareaRef = useRef(null);
  const formId = useId();

  const adjustTextareaHeight = (el) => {
    if (!el) return;
    el.style.height = `${MIN_TEXTAREA_HEIGHT}px`;
    const needed = Math.max(MIN_TEXTAREA_HEIGHT, el.scrollHeight);
    const snapped = Math.ceil(needed / RULE_LINE_HEIGHT) * RULE_LINE_HEIGHT;
    el.style.height = `${snapped}px`;
  };

  const handleNameChange = (e) => {
    setName(formatNameInput(e.target.value));
  };

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
    adjustTextareaHeight(e.target);
  };

  const validateFields = () => {
    setErrorMsg("");
    setSuccessMsg("");
    setFallbackLink(null);

    const trimmedName = formatNameInput(name).trim();
    const trimmedEmail = email.trim();
    const trimmedQuery = query.trim();

    if (!trimmedName || !trimmedEmail || !trimmedQuery) {
      setErrorMsg(
        "Please fill in Full Name, Email Address, and Celebration & Event Details."
      );
      return null;
    }

    if (!NAME_REGEX.test(trimmedName)) {
      setErrorMsg("Full Name must contain only letters.");
      return null;
    }

    if (!trimmedEmail.includes("@") || !EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg(
        "Please enter a valid email address containing @ (e.g. name@example.com)."
      );
      return null;
    }

    return { trimmedName, trimmedEmail, trimmedQuery };
  };

  const finalizeSubmit = (trimmedName, trimmedEmail, trimmedQuery, linkInfo) => {
    setSubmitting(true);
    import("../../backend/services/auth.js")
      .then(({ contact }) => contact(trimmedName, trimmedEmail, trimmedQuery))
      .catch(() => {
        // Direct WhatsApp/Gmail remains active even if offline
      })
      .finally(() => {
        setSubmitting(false);
        setFallbackLink(linkInfo);
        setSuccessMsg(linkInfo.notice);
        setName("");
        setEmail("");
        setQuery("");
        if (textareaRef.current) {
          textareaRef.current.style.height = `${MIN_TEXTAREA_HEIGHT}px`;
        }
        onSuccess?.();
      });
  };

  const handleSendGmail = () => {
    const valid = validateFields();
    if (!valid) return;

    const { trimmedName, trimmedEmail, trimmedQuery } = valid;
    const subject = `Photography Enquiry from ${trimmedName} - ClicksNew`;
    const body = [
      `Full Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      "",
      "Celebration & Event Details:",
      trimmedQuery,
    ].join("\n");

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      STUDIO_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    finalizeSubmit(trimmedName, trimmedEmail, trimmedQuery, {
      url: gmailUrl,
      label: "Open Gmail",
      notice: "Enquiry prepared in Gmail.",
    });
  };

  const handleSendWhatsApp = () => {
    const valid = validateFields();
    if (!valid) return;

    const { trimmedName, trimmedEmail, trimmedQuery } = valid;
    const message = [
      `Full Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Event Details: ${trimmedQuery}`,
    ].join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    finalizeSubmit(trimmedName, trimmedEmail, trimmedQuery, {
      url: waUrl,
      label: "Open WhatsApp",
      notice: "Enquiry prepared in WhatsApp.",
    });
  };

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        handleSendWhatsApp();
      }}
      noValidate
    >
      {heading ? (
        <div className="enquiry-form-header">
          <h3>{heading}</h3>
          {subtitle ? <p className="enquiry-form-subtitle">{subtitle}</p> : null}
        </div>
      ) : null}

      {errorMsg ? (
        <p className="enquiry-feedback enquiry-error" role="alert">
          {errorMsg}
        </p>
      ) : null}

      {successMsg ? (
        <p className="enquiry-feedback enquiry-success" role="status">
          {successMsg}{" "}
          {fallbackLink ? (
            <a
              href={fallbackLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="enquiry-wa-fallback"
            >
              {fallbackLink.label}
            </a>
          ) : null}
        </p>
      ) : null}

      <div className="enquiry-field">
        <label className="enquiry-label" htmlFor={`${formId}-name`}>
          Full Name
        </label>
        <input
          id={`${formId}-name`}
          type="text"
          className={`enquiry-underline-input ${inputClassName}`}
          value={name}
          required
          autoComplete="name"
          onChange={handleNameChange}
        />
      </div>

      <div className="enquiry-field">
        <label className="enquiry-label" htmlFor={`${formId}-email`}>
          Email Address
        </label>
        <input
          id={`${formId}-email`}
          type="email"
          className={`enquiry-underline-input ${inputClassName}`}
          value={email}
          required
          autoComplete="email"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="enquiry-field">
        <label className="enquiry-label" htmlFor={`${formId}-details`}>
          Celebration &amp; Event Details
        </label>
        <textarea
          id={`${formId}-details`}
          ref={textareaRef}
          rows={2}
          className={`enquiry-ruled-textarea ${inputClassName}`}
          value={query}
          required
          onChange={handleQueryChange}
        />
      </div>

      <div className="enquiry-send-row">
        <span className="enquiry-send-label">Send enquiry via</span>
        <div className="enquiry-logo-actions">
          <button
            type="button"
            className="enquiry-logo-btn gmail-logo-btn"
            onClick={handleSendGmail}
            disabled={submitting}
            aria-label="Send enquiry via Gmail"
            title="Send via Gmail"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="enquiry-svg-icon">
              <path
                fill="#EA4335"
                d="M20 18h-2V9.25L12 13.75 6 9.25V18H4V6h1.2l6.8 5.1L18.8 6H20v12z"
              />
              <path fill="#4285F4" d="M4 6h1.2L6 9.25V18H4V6z" />
              <path fill="#34A853" d="M18.8 6H20v12h-2V9.25L18.8 6z" />
              <path
                fill="#FBBC05"
                d="M5.2 6H6l6 4.5L18 6h.8L12 11.1 5.2 6z"
              />
            </svg>
            <span>Gmail</span>
          </button>

          <button
            type="button"
            className="enquiry-logo-btn whatsapp-logo-btn"
            onClick={handleSendWhatsApp}
            disabled={submitting}
            aria-label="Send enquiry via WhatsApp"
            title="Send via WhatsApp"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="enquiry-svg-icon">
              <path
                fill="#25D366"
                d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.38 1.47.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.48.22.55.34.07.12.07.7-.17 1.38z"
              />
            </svg>
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </form>
  );
}
