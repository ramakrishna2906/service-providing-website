import React, { useEffect, useState } from "react";
import { api } from "../api/client.js";

const STACKS = ["Web App", "AI / LLM / Agents", "Mobile App", "Backend / API", "Database", "Cloud / DevOps", "Legacy Code"];
const SEVERITIES = [
  { code: "P4", title: "P4 Minor", desc: "Cosmetic / edge bug" },
  { code: "P3", title: "P3 Normal", desc: "Degraded workflow" },
  { code: "P2", title: "P2 High", desc: "Major feature down" },
  { code: "P1", title: "P1 Outage", desc: "Revenue / prod halted" },
];
const MODELS = [
  { id: "single", label: "One-Time Fix" },
  { id: "sprint", label: "Rescue Sprint" },
  { id: "retainer", label: "Monthly Retainer" },
];

function computeLocalFallback({ stack, sev, model, notes }) {
  const lower = notes.toLowerCase();
  let track = "Full-Stack Bug Rescue";
  let category = "Bugs & Crashes";
  let summary =
    "Best for reproducing, isolating, and permanently patching active software issues with automated checks.";
  let steps = [
    "Log & error reproduction inside isolated sandbox",
    "Root-cause patch with rollback-safe PR review",
    "Automated regression check & handover brief",
  ];

  if (
    stack === "AI / LLM / Agents" ||
    /llm|rag|agent|mcp|prompt|hallucinat|token|embedding|eval|guardrail|openai|gemini|claude|gpu|cuda|fine-tun|\bai\b/.test(
      lower
    )
  ) {
    track = /inject|safety|mcp|guardrail|permis|jailbreak|leak/.test(lower)
      ? "AI Agent Security & Guardrail Audit"
      : "AI, LLM & RAG Reliability Rescue";
    category = "AI & LLM Issues";
    summary =
      "Eliminate hallucinations, broken RAG retrieval, prompt injection risks, infinite agent tool loops, and runaway token spend.";
    steps = [
      "Trace prompts, tool calls, embeddings & latency/token bottlenecks",
      "Deploy hybrid retrieval, guardrails & budget circuit breakers",
      "Ship automated golden-set eval suite to block regressions",
    ];
  } else if (stack === "Cloud / DevOps" || /deploy|docker|aws|504/.test(lower)) {
    track = "Cloud & Incident Recovery";
    category = "Cloud & DevOps";
    summary = "Infrastructure and pipeline specialists stabilize traffic, recover failed nodes, and harden alerts.";
    steps = [
      "Immediate cluster, DNS & load-balancer health check",
      "Restore service availability & isolate bad rollout",
      "Add alert thresholds & post-mortem runbook",
    ];
  } else if (stack === "Database" || /slow|latency|memory|timeout/.test(lower)) {
    track = "Performance & Query Rescue";
    category = "Performance";
    summary = "Targeted profiling for slow queries, memory leaks, connection exhaustion, and high compute costs.";
    steps = [
      "Query plan, flamegraph & heap snapshot profiling",
      "Index, caching & transaction boundary optimization",
      "Load-tested before/after latency verification",
    ];
  } else if (/auth|hack|security|vuln|leak/.test(lower)) {
    track = "Security Rapid Remediation";
    category = "Security";
    summary = "Confidential audit and immediate patching for exposed endpoints, auth flaws, and CVEs.";
    steps = [
      "Immediate exposure containment & secret rotation",
      "Auth/RBAC review & dependency vulnerability patching",
      "Retest verification under mutual NDA",
    ];
  } else if (stack === "Legacy Code") {
    track = "Legacy Codebase Stabilization";
    category = "Legacy Rescue";
    summary = "Incremental modernization that keeps your live business running while replacing fragile debt.";
    steps = [
      "Baseline architecture & critical-path risk audit",
      "Wrap revenue workflows with smoke tests",
      "Safe incremental refactor & CI/CD automation",
    ];
  } else if (stack === "Backend / API" && /webhook|stripe|sync/.test(lower)) {
    track = "API & Data Integrity Fix";
    category = "API & Data";
    summary = "Restore reliable webhook delivery, eliminate duplicate rows, and reconcile drifted records.";
    steps = [
      "Audit failed events & queue dead-letter logs",
      "Deploy idempotent handlers & retry guardrails",
      "Run dry-run verified data reconciliation",
    ];
  }

  const sevMap = {
    P4: { sla: "Next business day", window: "2 – 4 days", mult: 0.85, sevText: "P4 - Low" },
    P3: { sla: "< 2 hours", window: "24 – 48 hrs", mult: 1, sevText: "P3 - Normal" },
    P2: { sla: "< 45 minutes", window: "6 – 18 hrs", mult: 1.35, sevText: "P2 - High" },
    P1: { sla: "< 15 minutes", window: "1 – 6 hrs", mult: 1.8, sevText: "P1 - Critical Outage" },
  };
  const sInfo = sevMap[sev];
  const base =
    model === "sprint" ? [2200, 4200, "Rescue Sprint"] : model === "retainer" ? [1450, 3200, "Monthly Retainer"] : [390, 850, "One-Time Fix"];
  const low = Math.round((base[0] * sInfo.mult) / 10) * 10;
  const high = Math.round((base[1] * sInfo.mult) / 10) * 10;
  const suffix = model === "retainer" ? "/mo" : "";

  return {
    stack,
    sev,
    sevText: sInfo.sevText,
    model,
    modelLabel: base[2],
    track: sev === "P1" ? `Emergency ${track}` : track,
    category,
    summary,
    sla: sInfo.sla,
    window: model === "sprint" ? "1 – 2 weeks" : model === "retainer" ? "Ongoing" : sInfo.window,
    price: `$${low.toLocaleString()} – $${high.toLocaleString()}${suffix}`,
    steps,
  };
}

export default function DiagnosticEstimator({ onBookEstimate }) {
  const [stack, setStack] = useState("Web App");
  const [sev, setSev] = useState("P3");
  const [model, setModel] = useState("single");
  const [notes, setNotes] = useState("");
  const [estimate, setEstimate] = useState(() =>
    computeLocalFallback({ stack: "Web App", sev: "P3", model: "single", notes: "" })
  );

  useEffect(() => {
    const local = computeLocalFallback({ stack, sev, model, notes });
    setEstimate(local);

    const timer = setTimeout(async () => {
      try {
        const res = await api.computeEstimate({ stack, sev, model, notes });
        if (res?.estimate) setEstimate(res.estimate);
      } catch {
        // Keep local fallback smoothly if API is offline
      }
    }, 180);

    return () => clearTimeout(timer);
  }, [stack, sev, model, notes]);

  return (
    <section className="section section-purple triage-section" id="triage" aria-labelledby="triage-title">
      <div className="triage-geo" aria-hidden="true">
        <span className="dot-grid dot-grid-triage-tr" />
        <span className="geo-block-lime" />
      </div>

      <div className="container">
        <div className="triage-header">
          <span className="eyebrow eyebrow-lime">Live Diagnostic Tool</span>
          <h2 id="triage-title" className="section-title text-lime">
            Estimate response time &amp; fix cost in 30 seconds.
          </h2>
          <p className="section-lead text-light">
            Configure your issue profile below to get an instant specialist track, SLA response target, and transparent price range via our Express API.
          </p>
        </div>

        <div className="triage-card">
          <div className="triage-controls">
            <fieldset className="triage-group">
              <legend>1. Where is the problem happening?</legend>
              <div className="chip-grid">
                {STACKS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`select-chip${stack === s ? " is-selected" : ""}`}
                    onClick={() => setStack(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="triage-group">
              <legend>2. How severe is the business impact?</legend>
              <div className="severity-grid">
                {SEVERITIES.map((s) => (
                  <button
                    key={s.code}
                    type="button"
                    data-sev={s.code}
                    className={`sev-chip${sev === s.code ? " is-selected" : ""}`}
                    onClick={() => setSev(s.code)}
                  >
                    <strong>{s.title}</strong>
                    <span>{s.desc}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="triage-group">
              <legend>3. Preferred engagement model</legend>
              <div className="chip-grid">
                {MODELS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`select-chip${model === m.id ? " is-selected" : ""}`}
                    onClick={() => setModel(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="triage-group">
              <label htmlFor="triageNotes" className="triage-label">
                4. Optional symptoms (helps match the right specialist)
              </label>
              <textarea
                id="triageNotes"
                rows="2"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. RAG bot hallucinating citations, runaway AI agent token loops, or 504 checkout timeouts..."
              />
            </div>
          </div>

          <aside className="triage-result" aria-live="polite" aria-label="Diagnostic estimate summary">
            <div className="result-top">
              <span className="result-pill">
                {sev === "P1" ? "Priority P1 Escalation" : `Matched · ${stack}`}
              </span>
              <h3>{estimate.track}</h3>
              <p>{estimate.summary}</p>
            </div>

            <div className="result-metrics">
              <div className="res-metric">
                <span>First Response SLA</span>
                <strong>{estimate.sla}</strong>
              </div>
              <div className="res-metric">
                <span>Est. Resolution</span>
                <strong>{estimate.window}</strong>
              </div>
              <div className="res-metric res-metric-wide">
                <span>Estimated Investment</span>
                <strong className="text-lime">{estimate.price}</strong>
              </div>
            </div>

            <div className="result-plan">
              <span className="plan-label">Immediate Action Plan</span>
              <ul>
                {estimate.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="btn-lime-block"
              onClick={() =>
                onBookEstimate({
                  category: estimate.category,
                  severity: estimate.sevText,
                  plan: `${estimate.track} · ${estimate.modelLabel} (${estimate.price})`,
                  details:
                    notes.trim() || `[${stack}] Requesting ${estimate.track} (${estimate.sla} SLA).`,
                })
              }
            >
              <span>Book This Estimate</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
