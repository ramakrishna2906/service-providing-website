import React, { useEffect, useRef, useState } from "react";
import { api } from "../api/client.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function IntakeModal({ open, prefill, onClose, onCreated, showToast }) {
  const ref = useRef(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "Bugs & Crashes",
    severity: "P3 - Normal",
    plan: "",
    details: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      category: prefill.category || prev.category,
      severity: prefill.severity || prev.severity,
      plan: prefill.plan ?? prev.plan,
      details: prefill.details ?? prev.details,
    }));
  }, [prefill]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !EMAIL_RE.test(form.email.trim()) || !form.details.trim()) {
      setError("Please provide your name, a valid email address, and a brief problem summary.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const { ticket, emailNotification } = await api.createTicket(form);
      onCreated(ticket);
      setForm({
        name: "",
        email: "",
        category: "Bugs & Crashes",
        severity: "P3 - Normal",
        plan: "",
        details: "",
      });
      onClose();
      showToast(
        emailNotification?.sent
          ? `Ticket ${ticket.ticketId} raised & emailed!`
          : `Ticket ${ticket.ticketId} created (email awaiting SMTP setup)`
      );
    } catch (err) {
      setError(err.message || "Could not create ticket. Make sure API & MongoDB are running.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <dialog
      ref={ref}
      className="modal-dialog"
      aria-labelledby="intakeTitle"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-head">
          <div>
            <span className="eyebrow eyebrow-purple">Quick Start</span>
            <h2 id="intakeTitle">Start a Software Rescue</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog">
            &times;
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="form-error-summary" role="alert">
              {error}
            </div>
          )}

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="mName">
                Your Name <span className="req">*</span>
              </label>
              <input
                id="mName"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Alex Rivera"
              />
            </div>
            <div className="field">
              <label htmlFor="mEmail">
                Work Email <span className="req">*</span>
              </label>
              <input
                id="mEmail"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="alex@startup.io"
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="mCategory">
                Issue Type <span className="req">*</span>
              </label>
              <select
                id="mCategory"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Bugs & Crashes">Bugs &amp; Crashes</option>
                <option value="AI & LLM Issues">AI, LLM, RAG &amp; Agent Issues</option>
                <option value="Performance">Performance &amp; Speed</option>
                <option value="Cloud & DevOps">Cloud, DevOps &amp; Outage</option>
                <option value="Security">Security &amp; Patching</option>
                <option value="Legacy Rescue">Legacy Codebase Rescue</option>
                <option value="API & Data">API, Webhook &amp; Data</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="mSeverity">Severity</label>
              <select
                id="mSeverity"
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value })}
              >
                <option value="P3 - Normal">P3 &mdash; Normal</option>
                <option value="P4 - Low">P4 &mdash; Low</option>
                <option value="P2 - High">P2 &mdash; High</option>
                <option value="P1 - Critical Outage">P1 &mdash; Critical Outage</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="mPlan">Selected Plan / Estimate</label>
            <input
              id="mPlan"
              type="text"
              value={form.plan}
              onChange={(e) => setForm({ ...form, plan: e.target.value })}
              placeholder="Auto-filled or optional"
            />
          </div>

          <div className="field">
            <label htmlFor="mDetails">
              Problem Summary <span className="req">*</span>
            </label>
            <textarea
              id="mDetails"
              rows="3"
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              placeholder="Briefly explain what is failing or what you need fixed..."
            />
          </div>

          <div className="modal-footer-actions">
            <button type="button" className="nav-pill nav-pill-white" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="cta-dark-pill" disabled={submitting}>
              <span className="cta-label">
                {submitting ? "Creating..." : "Create Ticket Now"}
              </span>
              <span className="cta-arrow" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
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
      </div>
    </dialog>
  );
}
