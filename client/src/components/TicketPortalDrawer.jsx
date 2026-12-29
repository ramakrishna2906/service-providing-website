import React, { useEffect, useRef, useState } from "react";
import { api } from "../api/client.js";

const STATUSES = ["All", "Open", "In Progress", "Resolved"];

export default function TicketPortalDrawer({
  open,
  tickets,
  loading,
  user,
  statusFilter,
  onStatusFilterChange,
  onLookupEmail,
  onRefresh,
  onClose,
  onNewTicket,
  onOpenAdmin,
  showToast,
}) {
  const ref = useRef(null);
  const [emailQuery, setEmailQuery] = useState("");
  const [commentDrafts, setCommentDrafts] = useState({});

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  async function handleAddComment(e, ticketId) {
    e.preventDefault();
    const text = (commentDrafts[ticketId] || "").trim();
    if (!text) return;
    try {
      await api.addComment(ticketId, { text });
      setCommentDrafts((prev) => ({ ...prev, [ticketId]: "" }));
      await onRefresh();
      showToast(`Note added to ${ticketId}`);
    } catch (err) {
      showToast(err.message || "Could not post comment.");
    }
  }

  async function handleCycleStatus(ticketId, nextStatus) {
    try {
      await api.updateTicketStatus(ticketId, nextStatus);
      await onRefresh();
      showToast(`${ticketId} marked as ${nextStatus}`);
    } catch (err) {
      showToast(err.message || "Engineer login required to change status.");
    }
  }

  async function handleDelete(ticketId) {
    try {
      await api.deleteTicket(ticketId);
      await onRefresh();
      showToast(`Deleted ticket ${ticketId}`);
    } catch (err) {
      showToast(err.message || "Engineer login required to delete tickets.");
    }
  }

  return (
    <dialog
      ref={ref}
      className="modal-dialog modal-dialog-drawer"
      aria-labelledby="portalTitle"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="modal-head">
          <div>
            <span className="eyebrow eyebrow-purple">
              {user ? `Admin · ${user.name}` : "MongoDB Ticket Tracker"}
            </span>
            <h2 id="portalTitle">{user ? "All Support Tickets" : "My Support Tickets"}</h2>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close ticket portal"
          >
            &times;
          </button>
        </div>

        {!user && (
          <form
            className="comment-form"
            onSubmit={(e) => {
              e.preventDefault();
              onLookupEmail(emailQuery.trim());
            }}
          >
            <label htmlFor="portalEmailLookup" className="sr-only">
              Look up tickets by email
            </label>
            <input
              id="portalEmailLookup"
              type="email"
              value={emailQuery}
              onChange={(e) => setEmailQuery(e.target.value)}
              placeholder="Look up tickets by your email..."
            />
            <button type="submit" className="mini-btn">
              Find
            </button>
          </form>
        )}

        <div className="portal-toolbar">
          <div className="filter-bar" role="group" aria-label="Filter tickets by status">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                className={`filter-pill${statusFilter === s ? " is-active" : ""}`}
                aria-pressed={statusFilter === s}
                onClick={() => onStatusFilterChange(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <button type="button" className="nav-pill nav-pill-lime nav-pill-sm" onClick={onNewTicket}>
            + New
          </button>
        </div>

        {!user && (
          <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
            Engineers &amp; admins:{" "}
            <button
              type="button"
              className="link-reset"
              style={{ padding: 0, fontSize: "0.8rem" }}
              onClick={onOpenAdmin}
            >
              Sign in via JWT
            </button>{" "}
            to update statuses and manage all tickets.
          </div>
        )}

        <div className="portal-content">
          {loading ? (
            <div className="empty-state">
              <p>Loading tickets from MongoDB...</p>
            </div>
          ) : tickets.length === 0 ? (
            <div className="empty-state">
              <h3>No tickets in &ldquo;{statusFilter}&rdquo;</h3>
              <p>Submit a software problem or try searching with your work email.</p>
            </div>
          ) : (
            tickets.map((t) => {
              const statusCls =
                t.status === "Resolved"
                  ? "status-resolved"
                  : t.status === "In Progress"
                    ? "status-progress"
                    : "status-open";
              const nextStatus =
                t.status === "Open"
                  ? "In Progress"
                  : t.status === "In Progress"
                    ? "Resolved"
                    : "Open";

              return (
                <article className="ticket-card" key={t.ticketId}>
                  <div className="ticket-head">
                    <span className="ticket-id">
                      {t.ticketId}
                      {t.isDemo ? " · Demo" : ""}
                    </span>
                    <span className={`status-pill ${statusCls}`}>{t.status}</span>
                  </div>
                  <h4>
                    {t.category} &mdash; {t.plan}
                  </h4>
                  <p>{t.details}</p>
                  <div className="ticket-meta-row">
                    <span>{t.severity}</span>
                    <span>{t.name}</span>
                    {t.attachment?.originalName && (
                      <span>&#128206; {t.attachment.originalName}</span>
                    )}
                  </div>

                  <div className="ticket-comments">
                    {(t.comments || []).map((c, i) => (
                      <div className="comment-bubble" key={c._id || i}>
                        <strong>{c.author}:</strong> {c.text}
                      </div>
                    ))}
                    <form
                      className="comment-form"
                      onSubmit={(e) => handleAddComment(e, t.ticketId)}
                    >
                      <label className="sr-only">Add note to {t.ticketId}</label>
                      <input
                        type="text"
                        value={commentDrafts[t.ticketId] || ""}
                        onChange={(e) =>
                          setCommentDrafts((prev) => ({ ...prev, [t.ticketId]: e.target.value }))
                        }
                        placeholder="Add follow-up note or log update..."
                        required
                      />
                      <button type="submit" className="mini-btn">
                        Post
                      </button>
                    </form>
                  </div>

                  <div className="ticket-actions">
                    {user && (
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => handleCycleStatus(t.ticketId, nextStatus)}
                      >
                        Mark {nextStatus}
                      </button>
                    )}
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(t.ticketId);
                          showToast(`Copied ${t.ticketId}`);
                        } catch {
                          showToast(`Ticket ID: ${t.ticketId}`);
                        }
                      }}
                    >
                      Copy ID
                    </button>
                    {user && (
                      <button
                        type="button"
                        className="mini-btn mini-btn-danger"
                        onClick={() => handleDelete(t.ticketId)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </dialog>
  );
}
