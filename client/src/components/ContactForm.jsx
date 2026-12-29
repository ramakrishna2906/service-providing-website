import React, { useEffect, useState } from "react";
import { api } from "../api/client.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({ prefill, onTicketCreated, onOpenPortal, showToast }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    category: "",
    severity: "P3 - Normal",
    plan: "",
    details: "",
  });
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [createdTicket, setCreatedTicket] = useState(null);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      ...(prefill.category ? { category: prefill.category } : {}),
      ...(prefill.severity ? { severity: prefill.severity } : {}),
      ...(prefill.plan !== undefined ? { plan: prefill.plan } : {}),
      ...(prefill.details !== undefined ? { details: prefill.details } : {}),
    }));
  }, [prefill]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErr = {};
    if (!form.name.trim()) nextErr.name = "Please enter your name.";
    if (!EMAIL_RE.test(form.email.trim())) nextErr.email = "Please enter a valid work email address.";
    if (!form.category) nextErr.category = "Please select a problem category.";
    if (!form.details.trim()) nextErr.details = "Please enter your problem description.";

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmitting(true);
    setApiError("");
    try {
      const { ticket, emailNotification } = await api.createTicket(form, file);
      setCreatedTicket({ ...ticket, emailSent: Boolean(emailNotification?.sent) });
      onTicketCreated(ticket);
      setForm({
        name: "",
        email: "",
        company: "",
        category: "",
        severity: "P3 - Normal",
        plan: "",
        details: "",
      });
      setFile(null);
      showToast(
        emailNotification?.sent
          ? `Ticket ${ticket.ticketId} raised & emailed!`
          : `Ticket ${ticket.ticketId} created (email awaiting SMTP setup)`
      );
    } catch (err) {
      setApiError(err.message || "Could not submit ticket. Ensure backend & MongoDB are running.");
    } finally {
      setSubmitting(false);
    }
  }

  function downloadReceipt() {
    if (!createdTicket) return;
    const blob = new Blob([JSON.stringify(createdTicket, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${createdTicket.ticketId}-receipt.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded receipt for ${createdTicket.ticketId}`);
  }

  return (
    <section className="section section-lavender contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-info-panel">
          <span className="eyebrow eyebrow-lime">Contact Us</span>
          <h2 id="contact-title" className="section-title text-white">
            Ready to clear your biggest software blocker?
          </h2>
          <p className="contact-lead">
            Submit your problem below &mdash; it persists directly to MongoDB with optional log attachment upload and generates a trackable Ticket ID.
          </p>

          <div className="contact-channels">
            <div className="channel-card">
              <span className="ch-label">Emergency Hotline</span>
              <a href="tel:+18005550194" className="ch-value">
                +1 (800) 555-0194
              </a>
            </div>
            <div className="channel-card">
              <span className="ch-label">Engineering Desk</span>
              <a href="mailto:support@arohaforever.services" className="ch-value">
                support@arohaforever.services
              </a>
            </div>
            <div className="channel-card">
              <span className="ch-label">Live Portal Status</span>
              <span className="ch-value status-live">
                <span className="live-dot" aria-hidden="true" />
                Engineers Online &middot; &lt;15m P1 SLA
              </span>
            </div>
          </div>

          <button type="button" className="nav-pill nav-pill-white portal-cta-btn" onClick={onOpenPortal}>
            Open My Tickets Portal <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        <div className="contact-form-card">
          {!createdTicket ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-head">
                <h3>Open a Support Ticket</h3>
                <p>No payment required until we confirm scope &amp; ETA.</p>
              </div>

              {(Object.keys(errors).length > 0 || apiError) && (
                <div className="form-error-summary" role="alert">
                  {apiError || `Please fix ${Object.keys(errors).length} required field(s) below.`}
                </div>
              )}

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="cName">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    id="cName"
                    type="text"
                    value={form.name}
                    aria-invalid={Boolean(errors.name)}
                    onChange={(e) => setField("name", e.target.value)}
                    placeholder="Priya Sharma"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div className="field">
                  <label htmlFor="cEmail">
                    Work Email <span className="req">*</span>
                  </label>
                  <input
                    id="cEmail"
                    type="email"
                    value={form.email}
                    aria-invalid={Boolean(errors.email)}
                    onChange={(e) => setField("email", e.target.value)}
                    placeholder="priya@company.com"
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="cCompany">Company / Product</label>
                  <input
                    id="cCompany"
                    type="text"
                    value={form.company}
                    onChange={(e) => setField("company", e.target.value)}
                    placeholder="Acme Cloud"
                  />
                </div>
                <div className="field">
                  <label htmlFor="cCategory">
                    Problem Category <span className="req">*</span>
                  </label>
                  <select
                    id="cCategory"
                    value={form.category}
                    aria-invalid={Boolean(errors.category)}
                    onChange={(e) => setField("category", e.target.value)}
                  >
                    <option value="">Select a category...</option>
                    <option value="AI & LLM Issues">AI, LLM, RAG &amp; Agent Issues</option>
                    <option value="Bugs & Crashes">Bugs &amp; Crashes</option>
                    <option value="Performance">Performance &amp; Speed</option>
                    <option value="Cloud & DevOps">Cloud, DevOps &amp; Outage</option>
                    <option value="Security">Security &amp; Patching</option>
                    <option value="Legacy Rescue">Legacy Codebase Rescue</option>
                    <option value="API & Data">API, Webhook &amp; Data</option>
                  </select>
                  {errors.category && <span className="field-error">{errors.category}</span>}
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="cSeverity">Urgency Level</label>
                  <select
                    id="cSeverity"
                    value={form.severity}
                    onChange={(e) => setField("severity", e.target.value)}
                  >
                    <option value="P3 - Normal">P3 &mdash; Normal (2&ndash;4h SLA)</option>
                    <option value="P4 - Low">P4 &mdash; Low (Next Day)</option>
                    <option value="P2 - High">P2 &mdash; High (&lt; 45 min SLA)</option>
                    <option value="P1 - Critical Outage">P1 &mdash; Critical Outage (&lt; 15 min SLA)</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="cPlan">Target Plan / Estimate</label>
                  <input
                    id="cPlan"
                    type="text"
                    value={form.plan}
                    onChange={(e) => setField("plan", e.target.value)}
                    placeholder="Optional (auto-filled from estimator)"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="cDetails">
                  Describe the Software Problem <span className="req">*</span>
                </label>
                <textarea
                  id="cDetails"
                  rows="4"
                  value={form.details}
                  aria-invalid={Boolean(errors.details)}
                  onChange={(e) => setField("details", e.target.value)}
                  placeholder="What broke, when did it start, and what is the expected behavior?"
                />
                {errors.details && <span className="field-error">{errors.details}</span>}
              </div>

              <div className="field">
                <label htmlFor="cAttachment">Attach Log / Screenshot (Uploaded via Multer)</label>
                <input
                  id="cAttachment"
                  type="file"
                  accept=".log,.txt,.json,.png,.jpg,.jpeg,.pdf"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
                <span className="file-hint">
                  {file
                    ? `Ready to upload: ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`
                    : "Max 10 MB · Logs, stack traces, or screenshots"}
                </span>
              </div>

              <div className="form-submit-row">
                <button type="submit" className="cta-dark-pill cta-full" disabled={submitting}>
                  <span className="cta-label">
                    {submitting ? "Saving Ticket..." : "Submit Support Ticket"}
                  </span>
                  <span className="cta-arrow" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 5 7 7-7 7" />
                    </svg>
                  </span>
                </button>
              </div>
            </form>
          ) : (
            <div className="ticket-success" aria-live="polite">
              <div className="success-badge" aria-hidden="true">
                &#10003;
              </div>
              <h3>Ticket Created Successfully</h3>
              <p>
                {createdTicket.emailSent
                  ? "Your ticket and message have been emailed to our engineering desk."
                  : "Your ticket is logged in the portal. Configure SMTP_PASS in server/.env to enable instant Gmail delivery."}
              </p>
              <div className="success-id-box">
                <span>Ticket ID</span>
                <strong>{createdTicket.ticketId}</strong>
              </div>
              <p className="success-meta">
                {createdTicket.category} &middot; {createdTicket.severity} &middot; Status:{" "}
                {createdTicket.status}
              </p>
              <div className="success-actions">
                <button type="button" className="nav-pill nav-pill-lime" onClick={onOpenPortal}>
                  Track in Portal
                </button>
                <button type="button" className="nav-pill nav-pill-white" onClick={downloadReceipt}>
                  Download Receipt
                </button>
                <button
                  type="button"
                  className="link-reset"
                  onClick={() => setCreatedTicket(null)}
                >
                  Submit another issue
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
