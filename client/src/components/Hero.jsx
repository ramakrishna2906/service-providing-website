import React from "react";

export default function Hero({ onOpenIntake }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-geo" aria-hidden="true">
        <div className="dot-grid dot-grid-tl" />
        <div className="dot-grid dot-grid-mr" />

        <svg
          className="hero-facets"
          viewBox="0 0 640 720"
          preserveAspectRatio="xMaxYMid slice"
          focusable="false"
        >
          <polygon points="360,120 640,120 640,360" fill="rgba(255,255,255,0.06)" />
          <polygon points="180,260 360,120 360,360" fill="rgba(255,255,255,0.05)" />
          <polygon points="360,360 640,360 360,600" fill="rgba(48,20,104,0.16)" />
          <polygon points="360,120 510,240 360,360" fill="rgba(255,255,255,0.04)" />
          <polygon points="510,240 640,120 640,360" fill="rgba(48,20,104,0.12)" />
          <polygon points="180,480 360,360 360,600" fill="rgba(255,255,255,0.04)" />
          <polygon points="40,600 180,480 180,720" fill="rgba(48,20,104,0.1)" />
        </svg>

        <div className="hero-circles">
          <span className="circle-lavender" />
          <span className="circle-white" />
        </div>

        <div className="hero-squares">
          <span className="sq sq-lime" />
          <span className="sq sq-white" />
          <span className="sq sq-tint" />
        </div>
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            Software Problem
            <br />
            Solving Studio
          </h1>
          <p className="hero-subtitle">
            Diagnosing, Fixing &amp; Scaling Software &amp; AI Systems.
            <br />
            Focus: Root-Cause, Zero-Downtime &amp; Safe AI Engineering
          </p>

          <div className="hero-actions">
            <button type="button" className="cta-dark-pill" onClick={onOpenIntake}>
              <span className="cta-label">SOLVE MY ISSUE &mdash; 2026</span>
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

            <a href="#triage" className="hero-secondary-link">
              Try live estimator <span aria-hidden="true">&darr;</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <figure className="hero-art-frame">
            <img
              src="/assets/hero-engineer.svg"
              alt="Editorial illustration of a software engineer diagnosing system dashboards, alerts, and code at a multi-screen workstation"
              width="820"
              height="620"
              className="hero-art-img"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
