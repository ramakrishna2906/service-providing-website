import React, { useEffect, useRef } from "react";

export default function DetailModal({ detail, onClose, onAction }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (detail && !dialog.open) dialog.showModal();
    if (!detail && dialog.open) dialog.close();
  }, [detail]);

  if (!detail) return <dialog ref={ref} className="modal-dialog" />;

  const isService = detail.type === "service";
  const item = detail.data;

  return (
    <dialog
      ref={ref}
      className="modal-dialog"
      aria-labelledby="detailTitle"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modal-card modal-card-wide">
        <div className="modal-head">
          <div>
            <span className="eyebrow eyebrow-purple">
              {isService ? item.category : `Case Study · ${item.category}`}
            </span>
            <h2 id="detailTitle">{item.title}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog">
            &times;
          </button>
        </div>

        <div className="detail-body">
          {isService ? (
            <>
              <p style={{ margin: 0, color: "var(--muted)" }}>{item.summary}</p>
              <div className="detail-highlight-grid">
                <div className="detail-stat">
                  <span>Target Response</span>
                  <strong>{item.sla}</strong>
                </div>
                <div className="detail-stat">
                  <span>Typical Turnaround</span>
                  <strong>{item.timeline}</strong>
                </div>
                <div className="detail-stat">
                  <span>Starting Investment</span>
                  <strong>
                    {item.price} {item.unit}
                  </strong>
                </div>
                <div className="detail-stat">
                  <span>Warranty Included</span>
                  <strong>30-Day Same-Cause Guarantee</strong>
                </div>
              </div>
              <div className="detail-section">
                <h4>Key Deliverables</h4>
                <ul className="detail-list">
                  {item.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <>
              <div
                className="detail-stat"
                style={{ background: "var(--charcoal)", borderColor: "var(--charcoal)" }}
              >
                <span style={{ color: "#c2c5d6" }}>Verified Outcome</span>
                <strong style={{ color: "var(--lime)", fontSize: "1.3rem" }}>{item.metric}</strong>
              </div>
              <div className="detail-section">
                <h4>Symptom</h4>
                <p>{item.symptom}</p>
              </div>
              <div className="detail-section">
                <h4>Root Cause</h4>
                <p>{item.rootCause}</p>
              </div>
              <div className="detail-section">
                <h4>Engineering Fix</h4>
                <p>{item.fix}</p>
              </div>
              <div className="detail-section">
                <h4>Measured Result</h4>
                <p>{item.outcome}</p>
              </div>
              <div className="case-tags">
                {(item.tags || []).map((t) => (
                  <span className="case-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="modal-footer-actions">
          <button type="button" className="nav-pill nav-pill-white" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="nav-pill nav-pill-lime"
            onClick={() => onAction(detail)}
          >
            {isService ? "Request This Service →" : "Facing a Similar Issue? →"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
