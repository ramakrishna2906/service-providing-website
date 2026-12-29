export const SERVICE_CATEGORIES = [
  "All",
  "AI & LLM Issues",
  "Bugs & Crashes",
  "Performance",
  "Cloud & DevOps",
  "Security",
  "Legacy Rescue",
  "API & Data",
];

export const PRICING_PLANS = {
  incident: [
    {
      name: "Rapid Fix",
      badge: "One-Time Rescue",
      price: "$390",
      period: "/ issue",
      desc: "Ideal for a single urgent bug, broken deployment, or API failure.",
      featured: false,
      features: [
        "Root-cause triage in < 2 hours",
        "1 isolated bug or config issue resolved",
        "Regression check & PR review",
        "30-day same-cause warranty",
      ],
      cta: "Book Rapid Fix",
    },
    {
      name: "Rescue Sprint",
      badge: "Most Popular",
      price: "$2,400",
      period: "/ sprint",
      desc: "Deep 1–2 week stabilization for flaky systems, speed bottlenecks, or debt.",
      featured: true,
      features: [
        "Dedicated senior engineering pod",
        "Multi-bug backlog, perf & security fixes",
        "CI/CD & automated monitoring setup",
        "Full architecture & runbook handover",
      ],
      cta: "Start Rescue Sprint",
    },
    {
      name: "Emergency P1",
      badge: "24/7 On-Call",
      price: "$890",
      period: "/ outage",
      desc: "Immediate live war-room response when production or revenue is halted.",
      featured: false,
      features: [
        "< 15 min senior engineer response",
        "Direct Slack/Teams incident bridge",
        "Rollback & traffic restoration priority",
        "Executive post-mortem summary",
      ],
      cta: "Trigger Emergency Help",
    },
  ],
  monthly: [
    {
      name: "Essential Care",
      badge: "Save 18%",
      price: "$1,450",
      period: "/ month",
      desc: "Proactive bug-fixing & reliability support for growing SaaS teams.",
      featured: false,
      features: [
        "Up to 15 senior engineering hrs/mo",
        "< 4 hr business-hours SLA",
        "Monthly dependency & CVE checks",
        "Private ticket portal & reports",
      ],
      cta: "Choose Essential Care",
    },
    {
      name: "Growth Shield",
      badge: "Best Value",
      price: "$3,200",
      period: "/ month",
      desc: "Ongoing debugging, performance tuning, and priority incident rescue.",
      featured: true,
      features: [
        "Up to 40 senior engineering hrs/mo",
        "< 30 min high-priority SLA",
        "Continuous perf & DB health audits",
        "Shared Slack channel with leads",
      ],
      cta: "Choose Growth Shield",
    },
    {
      name: "Enterprise 24/7",
      badge: "Custom SLA",
      price: "$5,900",
      period: "/ month",
      desc: "Always-on SRE & software rescue desk across multiple products.",
      featured: false,
      features: [
        "80+ engineering hrs/mo + rollover",
        "< 15 min 24/7 P1 outage guarantee",
        "Quarterly security & load drills",
        "Dedicated reliability architect",
      ],
      cta: "Choose Enterprise 24/7",
    },
  ],
};

export const FALLBACK_SERVICES = [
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
  },
];

export const FALLBACK_CASES = [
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
  },
];

export const FAQ_ITEMS = [
  {
    q: "How fast do you respond to a live production outage?",
    a: "For P1 production outages, our on-call senior engineers respond within 15 minutes, 24/7. You get direct Slack/Teams/Discord communication, an immediate triage checklist, and continuous progress updates until service is restored.",
  },
  {
    q: "Which tech stacks and cloud providers do you support?",
    a: "We debug and stabilize MERN (MongoDB, Express, React, Node.js), Next.js, Vue, Python (Django, FastAPI), Go, Java/Spring, PHP/Laravel, Ruby on Rails, React Native/Flutter, PostgreSQL/MySQL/Redis, Docker/Kubernetes, AWS, GCP, Azure, and legacy monoliths.",
  },
  {
    q: "How do you protect our source code and customer data?",
    a: "We sign mutual NDAs before accessing any repository or logs, follow least-privilege IAM roles, work inside encrypted environments, and revoke all temporary access automatically upon ticket closure and handover.",
  },
  {
    q: "What if a bug comes back after you fix it?",
    a: "Every delivered fix includes a 30-day warranty. If the exact same root cause resurfaces within 30 days, we investigate and resolve it again at zero additional charge.",
  },
  {
    q: "Do you fix AI, LLM, RAG, and agent-related production issues?",
    a: "Yes — we debug hallucinations, bad RAG chunking/retrieval, prompt drift after model updates, infinite agent tool-calling loops, MCP integration failures, prompt-injection vulnerabilities, runaway token bills, GPU inference bottlenecks, and automated eval-suite regressions.",
  },
  {
    q: "How does the MERN ticket portal work?",
    a: "Every request submitted on this site is persisted in MongoDB via Express REST endpoints with optional file attachment upload via Multer. You get a unique Ticket ID (ARF-2026-XXXX) to track status and post follow-ups; engineers log in via JWT auth to triage and resolve tickets.",
  },
];
