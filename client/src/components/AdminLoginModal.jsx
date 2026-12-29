import React, { useEffect, useRef, useState } from "react";
import { api, setAuthToken } from "../api/client.js";

export default function AdminLoginModal({ open, onClose, onLoginSuccess, showToast }) {
  const ref = useRef(null);
  const [email, setEmail] = useState("admin@arohaforever.services");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token, user } = await api.login(email.trim(), password);
      setAuthToken(token);
      setPassword("");
      onLoginSuccess(user);
      onClose();
      showToast(`Signed in as ${user.name}`);
    } catch (err) {
      setError(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <dialog
      ref={ref}
      className="modal-dialog"
      aria-labelledby="adminLoginTitle"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-head">
          <div>
            <span className="eyebrow eyebrow-purple">JWT Auth</span>
            <h2 id="adminLoginTitle">Engineer / Admin Login</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="form-error-summary" role="alert">
              {error}
            </div>
          )}

          <p style={{ margin: "0 0 16px", fontSize: "0.88rem", color: "var(--muted)" }}>
            Seeded dev credentials (after <code>npm run seed</code>):{" "}
            <code>admin@arohaforever.services</code> / <code>ArohaAdmin2026!</code>
          </p>

          <div className="field">
            <label htmlFor="adminEmail">Email</label>
            <input
              id="adminEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="adminPassword">Password</label>
            <input
              id="adminPassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <div className="modal-footer-actions">
            <button type="button" className="nav-pill nav-pill-white" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="nav-pill nav-pill-lime" disabled={loading}>
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
