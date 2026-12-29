import React from "react";

const METRICS = [
  { value: "< 15m", label: "Avg. Emergency Triage" },
  { value: "99.98%", label: "Uptime Restored" },
  { value: "420+", label: "Production Issues Fixed" },
  { value: "24/7", label: "Senior Engineer On-Call" },
];

export default function MetricsBand() {
  return (
    <section className="metrics-band" aria-label="Service reliability metrics">
      <div className="container metrics-grid">
        {METRICS.map((m) => (
          <div className="metric-item" key={m.label}>
            <span className="metric-value">{m.value}</span>
            <span className="metric-label">{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
