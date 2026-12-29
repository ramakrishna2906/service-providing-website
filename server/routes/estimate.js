import { Router } from "express";

const router = Router();

const SEV_MAP = {
  P4: { sla: "Next business day", window: "2 – 4 days", mult: 0.85, sevText: "P4 - Low" },
  P3: { sla: "< 2 hours", window: "24 – 48 hrs", mult: 1, sevText: "P3 - Normal" },
  P2: { sla: "< 45 minutes", window: "6 – 18 hrs", mult: 1.35, sevText: "P2 - High" },
  P1: { sla: "< 15 minutes", window: "1 – 6 hrs", mult: 1.8, sevText: "P1 - Critical Outage" },
};

// POST /api/estimate
router.post("/", (req, res) => {
  const stack = String(req.body.stack || "Web App");
  const sev = SEV_MAP[req.body.sev] ? req.body.sev : "P3";
  const model = ["single", "sprint", "retainer"].includes(req.body.model)
    ? req.body.model
    : "single";
  const notes = String(req.body.notes || "").toLowerCase();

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
      notes
    )
  ) {
    track = /inject|safety|mcp|guardrail|permis|jailbreak|leak/.test(notes)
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
  } else if (
    stack === "Cloud / DevOps" ||
    notes.includes("deploy") ||
    notes.includes("docker") ||
    notes.includes("aws") ||
    notes.includes("504")
  ) {
    track = "Cloud & Incident Recovery";
    category = "Cloud & DevOps";
    summary =
      "Infrastructure and pipeline specialists stabilize traffic, recover failed nodes, and harden alerts.";
    steps = [
      "Immediate cluster, DNS & load-balancer health check",
      "Restore service availability & isolate bad rollout",
      "Add alert thresholds & post-mortem runbook",
    ];
  } else if (
    stack === "Database" ||
    notes.includes("slow") ||
    notes.includes("latency") ||
    notes.includes("memory") ||
    notes.includes("timeout")
  ) {
    track = "Performance & Query Rescue";
    category = "Performance";
    summary =
      "Targeted profiling for slow queries, memory leaks, connection exhaustion, and high compute costs.";
    steps = [
      "Query plan, flamegraph & heap snapshot profiling",
      "Index, caching & transaction boundary optimization",
      "Load-tested before/after latency verification",
    ];
  } else if (
    notes.includes("auth") ||
    notes.includes("hack") ||
    notes.includes("security") ||
    notes.includes("vuln") ||
    notes.includes("leak")
  ) {
    track = "Security Rapid Remediation";
    category = "Security";
    summary =
      "Confidential audit and immediate patching for exposed endpoints, auth flaws, and CVEs.";
    steps = [
      "Immediate exposure containment & secret rotation",
      "Auth/RBAC review & dependency vulnerability patching",
      "Retest verification under mutual NDA",
    ];
  } else if (stack === "Legacy Code") {
    track = "Legacy Codebase Stabilization";
    category = "Legacy Rescue";
    summary =
      "Incremental modernization that keeps your live business running while replacing fragile debt.";
    steps = [
      "Baseline architecture & critical-path risk audit",
      "Wrap revenue workflows with smoke tests",
      "Safe incremental refactor & CI/CD automation",
    ];
  } else if (
    stack === "Backend / API" &&
    (notes.includes("webhook") || notes.includes("stripe") || notes.includes("sync"))
  ) {
    track = "API & Data Integrity Fix";
    category = "API & Data";
    summary =
      "Restore reliable webhook delivery, eliminate duplicate rows, and reconcile drifted records.";
    steps = [
      "Audit failed events & queue dead-letter logs",
      "Deploy idempotent handlers & retry guardrails",
      "Run dry-run verified data reconciliation",
    ];
  }

  const sInfo = SEV_MAP[sev];
  let priceLow = 390;
  let priceHigh = 850;
  let modelLabel = "One-Time Fix";

  if (model === "sprint") {
    priceLow = 2200;
    priceHigh = 4200;
    modelLabel = "Rescue Sprint";
  } else if (model === "retainer") {
    priceLow = 1450;
    priceHigh = 3200;
    modelLabel = "Monthly Retainer";
  }

  const low = Math.round((priceLow * sInfo.mult) / 10) * 10;
  const high = Math.round((priceHigh * sInfo.mult) / 10) * 10;
  const suffix = model === "retainer" ? "/mo" : "";

  if (sev === "P1") track = `Emergency ${track}`;

  res.json({
    estimate: {
      stack,
      sev,
      sevText: sInfo.sevText,
      model,
      modelLabel,
      track,
      category,
      summary,
      sla: sInfo.sla,
      window: model === "sprint" ? "1 – 2 weeks" : model === "retainer" ? "Ongoing" : sInfo.window,
      price: `$${low.toLocaleString()} – $${high.toLocaleString()}${suffix}`,
      priceLow: low,
      priceHigh: high,
      steps,
    },
  });
});

export default router;
