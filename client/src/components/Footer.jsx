import React, { useState } from "react";
import { api } from "../api/client.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Footer({ dbStatus, user, onOpenPortal, onOpenAdmin, onLogout, showToast }) {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isErr, setIsErr] = useState(false);

  async function handleSubscribe(e) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setIsErr(true);
      setFeedback("Enter a valid email address.");
      return;
    }
    try {
      const res = await api.subscribeNewsletter(email.trim());
      setIsErr(false);
      setFeedback(res.message || "Subscribed — welcome aboard!");
      setEmail("");
      showToast("Subscribed to Engineering Notes");
    } catch (err) {
      setIsErr(true);
      setFeedback(err.message || "Subscription failed.");
    }
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="brand brand-footer">
            <span className="brand-mark" aria-hidden="true">
              <span className="bm-sq bm-lime" />
              <span className="bm-sq bm-white" />
            </span>
            <span className="brand-wordmark">
              <strong>arohaforever</strong>
              <small>services</small>
            </span>
          </a>
          <p>
            End-to-end software diagnostics, bug rescue, cloud stabilization, and legacy modernization powered by MERN.
          </p>
          <div className="system-status">
            <span
              className="live-dot"
              style={{
                background: dbStatus === "connected" ? "var(--lime)" : "var(--coral)",
              }}
              aria-hidden="true"
            />
            <span>
              {dbStatus === "connected"
                ? "API & MongoDB Connected"
                : dbStatus === "checking"
                  ? "Checking API Status..."
                  : "Offline Preview Mode (Start API + MongoDB)"}
            </span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <a href="#vision">Vision &amp; Mission</a>
            </li>
            <li>
              <a href="#process">How We Work</a>
            </li>
            <li>
              <a href="#cases">Case Studies</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Solutions</h4>
          <ul>
            <li>
              <a href="#services">AI, RAG &amp; Agent Rescue</a>
            </li>
            <li>
              <a href="#services">Bug &amp; Crash Rescue</a>
            </li>
            <li>
              <a href="#services">Performance Tuning</a>
            </li>
            <li>
              <a href="#services">Cloud &amp; DevOps</a>
            </li>
            <li>
              <a href="#triage">Live Estimator</a>
            </li>
          </ul>
        </div>

        <div className="footer-col footer-newsletter">
          <h4>Engineering Notes</h4>
          <p>Monthly outage post-mortems &amp; reliability checklists. Zero spam.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
            <label htmlFor="nlEmail" className="sr-only">
              Email address for newsletter
            </label>
            <input
              id="nlEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
            <button type="submit" className="nl-btn">
              Join
            </button>
          </form>
          <span
            className="nl-feedback"
            aria-live="polite"
            style={{ color: isErr ? "#ffb499" : "var(--lime)" }}
          >
            {feedback}
          </span>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; 2026 Arohaforever Services. Built with MERN Stack.</p>
        <div className="footer-bottom-links">
          <a href="#faq">FAQ</a>
          <a href="#contact">Support</a>
          <button type="button" className="footer-portal-link" onClick={onOpenPortal}>
            My Tickets
          </button>
          {user ? (
            <button type="button" className="footer-portal-link" onClick={onLogout}>
              Logout ({user.name.split(" ")[0]})
            </button>
          ) : (
            <button type="button" className="footer-portal-link" onClick={onOpenAdmin}>
              Engineer Login
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
