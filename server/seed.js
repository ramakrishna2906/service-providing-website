import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import Service from "./models/Service.js";
import CaseStudy from "./models/CaseStudy.js";
import Ticket from "./models/Ticket.js";
import User from "./models/User.js";

dotenv.config();

const SERVICES_SEED = [
  {
    slug: "bug-rescue",
    category: "Bugs & Crashes",
    sla: "< 2h SLA",
    title: "Critical Bug & Crash Rescue",
    summary:
      "Pinpoint elusive race conditions, memory leaks, null crashes, and broken production flows fast.",
    price: "$390",
    unit: "starting / fix",
    bullets: [
      "Isolated reproduction & stack-trace audit",
      "Permanent patch with regression test",
      "30-day same-cause fix warranty",
    ],
    timeline: "6 – 48 hours",
    deliverables: [
      "Root-cause diagnostic report with exact commit/line reference",
      "Reviewed pull request with unit/integration regression tests",
      "Safe rollback plan and post-deploy verification checklist",
    ],
    order: 1,
  },
  {
    slug: "perf-tuning",
    category: "Performance",
    sla: "1 – 3 days",
    title: "Performance & Speed Tuning",
    summary:
      "Eliminate slow page loads, sluggish API endpoints, N+1 queries, and runaway cloud compute bills.",
    price: "$650",
    unit: "starting / audit",
    bullets: [
      "Core Web Vitals & bundle optimization",
      "Database indexing & slow-query tuning",
      "Before / after benchmark proof",
    ],
    timeline: "2 – 5 days",
    deliverables: [
      "Flamegraph & query execution plan breakdown",
      "Implemented caching, indexing, and asset optimizations",
      "Side-by-side latency & throughput comparison report",
    ],
    order: 2,
  },
  {
    slug: "cloud-devops",
    category: "Cloud & DevOps",
    sla: "< 15m P1",
    title: "Cloud, DevOps & Outage Recovery",
    summary:
      "Restore downed Kubernetes clusters, broken CI/CD pipelines, SSL failures, and misconfigured AWS/GCP infra.",
    price: "$550",
    unit: "starting / incident",
    bullets: [
      "24/7 emergency incident war-room",
      "CI/CD & zero-downtime deploy fixes",
      "Alerting & auto-recovery hardening",
    ],
    timeline: "15 min – 24 hours",
    deliverables: [
      "Immediate service restoration & traffic stabilization",
      "Hardened IaC / pipeline scripts (Docker, Terraform, Actions)",
      "Actionable incident post-mortem & on-call runbook",
    ],
    order: 3,
  },
  {
    slug: "security-patch",
    category: "Security",
    sla: "Same Day",
    title: "Security Audits & Rapid Patching",
    summary:
      "Close exposed APIs, auth bypasses, dependency CVEs, secrets leaks, and OWASP vulnerabilities safely.",
    price: "$890",
    unit: "starting / review",
    bullets: [
      "Auth, RBAC & API surface audit",
      "CVE remediation & secret rotation",
      "NDA-backed confidential handover",
    ],
    timeline: "1 – 4 days",
    deliverables: [
      "Severity-ranked vulnerability matrix (Critical → Low)",
      "Patched code, locked security headers & dependency upgrades",
      "Retest confirmation & team security hygiene brief",
    ],
    order: 4,
  },
  {
    slug: "legacy-rescue",
    category: "Legacy Rescue",
    sla: "1 – 2 wks",
    title: "Legacy Codebase Modernization",
    summary:
      "Rescue brittle monoliths, outdated frameworks, and undocumented apps without halting active business.",
    price: "$2,400",
    unit: "starting / sprint",
    bullets: [
      "Incremental strangler-fig migrations",
      "Automated test safety-net rollout",
      "Full architecture & onboarding docs",
    ],
    timeline: "1 – 2 weeks / sprint",
    deliverables: [
      "Dependency upgrade & deprecation removal roadmap",
      "Containerized local dev & reproducible build pipeline",
      "Modernized core modules with CI test coverage",
    ],
    order: 5,
  },
  {
    slug: "api-data",
    category: "API & Data",
    sla: "< 4h SLA",
    title: "API, Webhook & Data Integrity",
    summary:
      "Fix dropped payment webhooks, schema corruption, sync loops, third-party outages, and duplicate records.",
    price: "$490",
    unit: "starting / fix",
    bullets: [
      "Idempotent retry & dead-letter queues",
      "Safe data backfill & dedup scripts",
      "Contract validation & monitoring",
    ],
    timeline: "1 – 3 days",
    deliverables: [
      "Dry-run validated data repair & backfill scripts",
      "Webhook signature checks, retries & idempotency keys",
      "Schema guardrails and real-time failure alerts",
    ],
    order: 6,
  },
  {
    slug: "ai-rag-llm-rescue",
    category: "AI & LLM Issues",
    sla: "< 4h SLA",
    title: "LLM Hallucination, RAG & Prompt Rescue",
    summary:
      "Fix inaccurate RAG retrieval, prompt drift, broken JSON outputs, embedding mismatches, and high inference latency.",
    price: "$790",
    unit: "starting / audit",
    bullets: [
      "Hybrid search, chunking & rerank tuning",
      "Structured output & eval-harness setup",
      "Model routing & token cost reduction",
    ],
    timeline: "2 – 5 days",
    deliverables: [
      "End-to-end RAG & prompt trace report showing exact failure modes",
      "Tuned chunking, vector indexes, reranking & strict JSON schemas",
      "Automated golden-set evaluation suite for future model upgrades",
    ],
    order: 7,
  },
  {
    slug: "ai-agent-safety",
    category: "AI & LLM Issues",
    sla: "Same Day",
    title: "AI Agent, MCP & Safety Hardening",
    summary:
      "Stop prompt injection, runaway tool-calling loops, unguarded agent permissions, and flaky MCP/API integrations.",
    price: "$1,190",
    unit: "starting / review",
    bullets: [
      "Prompt-injection & jailbreak defenses",
      "Agent loop, rate & budget circuit breakers",
      "Least-privilege MCP & tool-call auditing",
    ],
    timeline: "2 – 6 days",
    deliverables: [
      "Red-team assessment of prompts, tools, memory & MCP boundaries",
      "Guardrails, input/output sanitization & human-in-the-loop gates",
      "Token-budget caps, tracing dashboards & incident runbook",
    ],
    order: 8,
  },
  {
    slug: "ai-evals-gpu-ops",
    category: "AI & LLM Issues",
    sla: "1 – 3 days",
    title: "AI Inference, GPU Ops & Eval Drift",
    summary:
      "Fix GPU out-of-memory crashes, slow vLLM/model serving, embedding migrations, and silent accuracy drift after updates.",
    price: "$950",
    unit: "starting / audit",
    bullets: [
      "vLLM, batching & quantization tuning",
      "Model drift & shadow-eval pipelines",
      "Zero-downtime model & vector upgrades",
    ],
    timeline: "2 – 5 days",
    deliverables: [
      "Latency, VRAM & throughput benchmark across quantized/serving configs",
      "Automated CI regression evals & canary model-swap workflow",
      "Re-indexing playbook for embedding/model version migrations",
    ],
    order: 9,
  },
];

const CASES_SEED = [
  {
    slug: "fintech-timeout",
    category: "Performance",
    metric: "4.8s → 180ms",
    title: "FinTech Checkout Timeout Rescue",
    summary:
      "Resolved peak-hour 504 errors causing 19% cart abandonment during flash sales.",
    tags: ["PostgreSQL", "Node.js", "Redis", "AWS"],
    symptom:
      "Checkout endpoints began timing out at 4.8+ seconds whenever concurrent users crossed 400/min, dropping paid orders.",
    rootCause:
      "An unindexed foreign key inside a nested ORM transaction triggered full-table scans and locked payment rows for up to 11 seconds.",
    fix: "Refactored the transaction boundary, added composite partial indexes, moved invoice PDF generation to an async queue, and introduced Redis idempotency keys.",
    outcome:
      "Median checkout latency dropped from 4.8s to 180ms (96% faster) with zero failed transactions across the following 3x traffic spike.",
    order: 1,
  },
  {
    slug: "saas-memory-leak",
    category: "Bugs & Crashes",
    metric: "14 crashes/day → 0",
    title: "B2B SaaS Memory Leak & OOM Elimination",
    summary:
      "Stopped hourly container restarts wiping active user sessions and background exports.",
    tags: ["Kubernetes", "TypeScript", "Fastify", "Grafana"],
    symptom:
      "Production pods climbed steadily to 2 GB RAM every 90 minutes and crashed with exit code 137.",
    rootCause:
      "Unbounded event listeners attached inside WebSocket reconnect handlers retained full request buffers in memory forever.",
    fix: "Captured heap snapshots under load, removed stale listener allocations, enforced graceful disconnect cleanup, and tuned readiness probes + memory alerts.",
    outcome:
      "Steady RAM usage stabilized below 340 MB with 100% uptime over the next 90 days and 38% lower cluster compute spend.",
    order: 2,
  },
  {
    slug: "webhook-integrity",
    category: "API & Data",
    metric: "100% reconciled",
    title: "Payment Webhook Drift & Billing Sync Fix",
    summary:
      "Eliminated mismatched subscription statuses between Stripe and an internal Postgres ledger.",
    tags: ["Stripe API", "Python", "Celery", "PostgreSQL"],
    symptom:
      "Out-of-order webhook retries downgraded paying annual customers and created duplicate invoice rows.",
    rootCause:
      "Webhook handler lacked event-timestamp ordering and idempotency tracking, blindly overwriting database state on delayed retries.",
    fix: "Built an idempotent event inbox table, enforced monotonic state transitions, and ran a verified backfill script across 48,000 accounts.",
    outcome:
      "Reconciled 100% of affected subscriptions within 36 hours and cut billing support tickets by 84%.",
    order: 3,
  },
  {
    slug: "legacy-upgrade",
    category: "Legacy Rescue",
    metric: "6x faster deploys",
    title: "Legacy Monolith Zero-Downtime Upgrade",
    summary:
      "Rescued a 7-year-old PHP/React platform stuck on EOL runtimes blocking enterprise deals.",
    tags: ["PHP 8", "React", "Docker", "GitHub Actions"],
    symptom:
      "Deployments took 45+ manual minutes on Fridays with frequent regressions and failed security questionnaires.",
    rootCause:
      "Tightly coupled global state, EOL dependencies with 29 high CVEs, and zero automated tests or reproducible containers.",
    fix: "Containerized local/staging builds, added smoke tests across revenue paths, upgraded runtime & dependencies iteratively, and automated CI/CD deploys.",
    outcome:
      "Deploy time dropped to 7 minutes with one-click rollbacks, unblocking two six-figure enterprise renewals.",
    order: 4,
  },
  {
    slug: "rag-hallucination-rescue",
    category: "AI & LLM Issues",
    metric: "9.2% → 1.4% errors",
    title: "Support Copilot Hallucination & RAG Fix",
    summary:
      "Eliminated fabricated refund policies and missed policy citations in a customer-facing AI assistant.",
    tags: ["RAG", "pgvector", "LLM Evals", "OpenAI"],
    symptom:
      "The AI support bot cited outdated docs or invented policy numbers on 1 in 6 conversations after a model version bump.",
    rootCause:
      "Oversized PDF chunks stripped table headers, naive cosine search missed exact SKU terms, and there was no automated eval gate.",
    fix: "Rebuilt ingestion with semantic Markdown chunking, switched to hybrid BM25 + vector search with cross-encoder reranking, enforced strict citation checks, and added a 250-case eval suite in CI.",
    outcome:
      "Unsupported claims fell from 9.2% to 1.4% (with grounded inline citations) while first-contact resolution rose 31%.",
    order: 5,
  },
  {
    slug: "ai-agent-cost-loop",
    category: "AI & LLM Issues",
    metric: "-74% token spend",
    title: "AI Agent Loop & Token Spike Elimination",
    summary:
      "Stopped recursive tool-calling storms and cut runaway monthly LLM bills from $18.4k to $4.8k.",
    tags: ["AI Agents", "MCP", "Redis", "TypeScript"],
    symptom:
      "Complex workflows hung for 90+ seconds and triggered $900/day token spikes whenever an external MCP tool timed out.",
    rootCause:
      "Unbounded retry loops re-sent growing conversation histories to a frontier model with zero caching, step caps, or fallback routing.",
    fix: "Added max-step & token-budget circuit breakers, semantic response caching in Redis, compact context summarization, and smart model routing (fast tier for triage, frontier for synthesis).",
    outcome:
      "Cut monthly AI spend by 74% and dropped p95 workflow completion time from 62s to 9.4s with zero infinite-loop incidents.",
    order: 6,
  },
];

async function runSeed() {
  await connectDB();

  for (const svc of SERVICES_SEED) {
    await Service.updateOne({ slug: svc.slug }, { $set: svc }, { upsert: true });
  }
  console.log(`[seed] Upserted ${SERVICES_SEED.length} services`);

  for (const cs of CASES_SEED) {
    await CaseStudy.updateOne({ slug: cs.slug }, { $set: cs }, { upsert: true });
  }
  console.log(`[seed] Upserted ${CASES_SEED.length} case studies`);

  await Ticket.updateOne(
    { ticketId: "ARF-2026-1042" },
    {
      $setOnInsert: {
        ticketId: "ARF-2026-1042",
        name: "Demo Workspace",
        email: "demo@example.com",
        company: "Northstar SaaS",
        category: "Performance",
        severity: "P2 - High",
        plan: "Rescue Sprint ($2,400)",
        details:
          "Dashboard analytics endpoint slows down past 3.5s after nightly sync completes.",
        status: "In Progress",
        isDemo: true,
        attachment: {
          originalName: "slow-query-explain.log",
          storedName: "",
          sizeBytes: 43008,
          mimeType: "text/plain",
        },
        comments: [
          {
            author: "Arohaforever Triage",
            role: "engineer",
            text: "Reproduced slow seq scan on events table. Testing composite index in staging.",
          },
        ],
      },
    },
    { upsert: true }
  );
  console.log("[seed] Ensured demo ticket ARF-2026-1042");

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@arohaforever.services").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "ArohaAdmin2026!";
  const adminName = process.env.ADMIN_NAME || "Arohaforever Admin";

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await User.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: "admin",
    });
    console.log(`[seed] Created admin account: ${adminEmail}`);
  } else {
    console.log(`[seed] Admin account already exists: ${adminEmail}`);
  }

  await mongoose.disconnect();
  console.log("[seed] Done.");
}

runSeed().catch((err) => {
  console.error("[seed] Failed:", err);
  process.exit(1);
});
