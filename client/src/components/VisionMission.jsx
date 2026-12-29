import React from "react";

export default function VisionMission() {
  return (
    <section className="section section-lavender" id="vision" aria-labelledby="vision-title">
      <div className="container vision-grid">
        <div className="vision-visual">
          <div className="vision-art-wrap">
            <span className="dot-grid dot-grid-purple" aria-hidden="true" />
            <img
              src="/assets/team-collab.svg"
              alt="Two software engineers collaborating around an architecture diagram to resolve a system issue"
              width="720"
              height="540"
              loading="lazy"
              className="vision-art-img"
            />
            <div className="floating-stat-card">
              <span className="stat-dot" aria-hidden="true" />
              <div>
                <strong>Root-Cause Guarantee</strong>
                <small>Every fix ships with tests &amp; a post-mortem</small>
              </div>
            </div>
          </div>
        </div>

        <div className="vision-content">
          <span className="eyebrow">Vision &amp; Mission</span>
          <h2 id="vision-title" className="section-title">
            We turn broken software into resilient growth engines.
          </h2>
          <p className="section-lead">
            Arohaforever Services embeds battle-tested engineers directly into your stack. No endless ticketing loops, no guesswork &mdash; just calm diagnosis, clean fixes, and measurable stability.
          </p>

          <div className="vm-cards">
            <article className="vm-card">
              <div className="vm-icon vm-icon-purple" aria-hidden="true">
                01
              </div>
              <div>
                <h3>Our Vision</h3>
                <p>
                  A world where startups and enterprises never lose revenue, sleep, or customer trust to preventable software failures.
                </p>
              </div>
            </article>

            <article className="vm-card">
              <div className="vm-icon vm-icon-lime" aria-hidden="true">
                02
              </div>
              <div>
                <h3>Our Mission</h3>
                <p>
                  To deliver end-to-end problem resolution &mdash; from emergency P1 outages to deep legacy refactoring &mdash; with transparent pricing and permanent safeguards.
                </p>
              </div>
            </article>
          </div>

          <div className="value-chips" aria-label="Core engineering principles">
            <span className="value-chip">Root-Cause First</span>
            <span className="value-chip">Zero-Blame Audits</span>
            <span className="value-chip">NDA &amp; Security-Ready</span>
            <span className="value-chip">Rollback Safe</span>
          </div>
        </div>
      </div>
    </section>
  );
}
