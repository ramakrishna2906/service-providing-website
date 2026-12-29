import React from "react";

const STEPS = [
  {
    num: "01",
    title: "Intake & Rapid Triage",
    text: "Submit logs, symptoms, or repo access. A senior engineer classifies severity and opens a dedicated war-room channel within minutes.",
    time: "15m – 2h",
  },
  {
    num: "02",
    title: "Root-Cause Audit",
    text: "We trace errors to the exact commit, query, memory leak, or misconfiguration — never applying brittle band-aids.",
    time: "Same Day",
  },
  {
    num: "03",
    title: "Fix, Test & Verify",
    text: "Patch ships behind tests and staging verification with instant rollback protection so production stays safe.",
    time: "Verified PR",
  },
  {
    num: "04",
    title: "Harden & Monitor",
    text: "Alerts, dashboards, runbooks, and a concise post-mortem ensure the same failure never wakes your team up twice.",
    time: "Permanent",
  },
];

export default function ProcessPipeline() {
  return (
    <section className="section section-lavender" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-center-head">
          <span className="eyebrow">How We Work</span>
          <h2 id="process-title" className="section-title">
            From outage alert to permanent fix in four clear steps.
          </h2>
        </div>

        <div className="process-grid">
          {STEPS.map((step) => (
            <article className="process-card" key={step.num}>
              <div className="process-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className="process-time">{step.time}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
