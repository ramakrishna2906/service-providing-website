import React from "react";

export default function CaseStudies({ cases, onViewCase }) {
  return (
    <section className="section section-white" id="cases" aria-labelledby="cases-title">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow eyebrow-purple">Proven Rescues</span>
            <h2 id="cases-title" className="section-title">
              Real software problems solved end to end.
            </h2>
          </div>
          <p className="section-side-note">
            Click any case study to inspect the root cause, fix architecture, and verified outcome.
          </p>
        </div>

        <div className="cases-grid">
          {cases.map((c) => (
            <article className="case-card" key={c.slug || c._id}>
              <div className="case-meta">
                <span className="service-tag">{c.category}</span>
                <span className="case-metric-badge">{c.metric}</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.summary}</p>
              <div className="case-tags">
                {(c.tags || []).map((t) => (
                  <span className="case-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <button type="button" className="case-cta" onClick={() => onViewCase(c)}>
                Read Post-Mortem <span aria-hidden="true">&rarr;</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
