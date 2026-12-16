export const PROFILE = {
  name: "Jerald Reyes",
  handle: "@dev-St0ic",
  role: "AI Automation & Full-Stack Engineer",
  location: "Manila, Philippines (UTC+8)",
  availability: "Open to Remote Full-Time & Automation Builds",
  email: "jeraldgreyes.dev@gmail.com",
  github: "https://github.com/dev-St0ic",
  linkedin: "https://www.linkedin.com/in/jerald-reyes-775b52455/",
  headline:
    "I engineer production AI automations, voice agents, and full-stack web & mobile systems.",
  subheadline:
    "Combining backend software engineering (Laravel, TypeScript, PostgreSQL) with self-hosted n8n orchestration and multimodal LLMs — shipping reliable tools that eliminate manual operations instead of fragile demos.",
};

export const PROOF_METRICS = [
  { value: "2 Live Apps", label: "Web Voice SaaS + Android APK" },
  { value: "5 Systems", label: "8 Self-Hosted n8n Workflows" },
  { value: "Full-Stack", label: "Next.js · Expo · Laravel · Postgres" },
  { value: "Production", label: "Real CRM & HRIS Engineering" },
];

export interface N8nSystem {
  id: string;
  code: string;
  title: string;
  category: "AI Agents & Voice" | "Finance & Ops" | "Sales";
  summary: string;
  reliability: string[];
  stack: string[];
  screenshot?: string;
  repoUrl: string;
}

export const N8N_SYSTEMS: N8nSystem[] = [
  {
    id: "05",
    code: "05a · 05b",
    title: "SnapLedger Mobile Receipt OCR & Approval Engine",
    category: "Finance & Ops",
    summary:
      "Receives compressed mobile camera JPEGs via webhook, converts Base64 to binary, extracts BIR 12% VAT & line items via Gemini Vision, enforces spend caps & alcohol flags, persists to PostgreSQL, emails auto-approved claims asynchronously, and handles manager approve/decline decisions with push alerts.",
    reliability: [
      "Non-blocking post-webhook Gmail confirmation",
      "Deterministic spend-cap & receipt hash checks",
      "Fault-tolerant Expo Push notification fallback",
    ],
    stack: ["n8n", "Gemini Vision", "PostgreSQL", "Gmail", "Expo Push"],
    screenshot: "/screenshots/n8n-05a.jpg",
    repoUrl: "https://github.com/dev-St0ic/n8n-ai-automations#project-5-snapledger-mobile-ai-receipt-ocr--expense-approval-engine",
  },
  {
    id: "04",
    code: "04a · 04b · 04c",
    title: "Omnichannel AI Booking Concierge & 24h Reminders",
    category: "AI Agents & Voice",
    summary:
      "Modular 3-workflow booking engine handling Telegram text & mobile voice notes (transcribed via Gemini Audio), persistent PostgreSQL chat memory, 6 live tools (DB availability, atomic booking, cancellations, Google Calendar, Gmail), bidirectional sync with FrontDesk AI, and an idempotent 15-minute 24h reminder cron.",
    reliability: [
      "PostgreSQL partial unique index blocks double-booking",
      "Fail-closed anti-hallucination prompt guardrails",
      "Idempotent reminder_24h_sent flag prevents duplicate emails",
    ],
    stack: ["n8n", "Telegram Bot", "Gemini Audio", "PostgreSQL", "Google Calendar"],
    screenshot: "/screenshots/n8n-04a.jpg",
    repoUrl: "https://github.com/dev-St0ic/n8n-ai-automations#project-4-ai-omnichannel-booking-concierge-24h-reminders--frontdesk-ai-bridge",
  },
  {
    id: "03",
    code: "03",
    title: "Autonomous Multi-Tool Support Agent + ResolveOps RAG",
    category: "AI Agents & Voice",
    summary:
      "Polls inbound support emails with prompt-injection delimiters, autonomously queries live PostgreSQL orders, calls the ResolveOps pgvector Hybrid RAG API for refund/SLA rules, logs tickets, and pauses mid-execution via Gmail Human-in-the-Loop approval before replying in-thread.",
    reliability: [
      "Untrusted-input XML delimiters against prompt injection",
      "True pause-and-resume Gmail supervisor sign-off",
      "Grounded strictly in pgvector RAG policy citations",
    ],
    stack: ["n8n", "AI Agent", "pgvector RAG", "PostgreSQL", "Gmail HITL"],
    screenshot: "/screenshots/n8n-03.jpg",
    repoUrl: "https://github.com/dev-St0ic/n8n-ai-automations#project-3-autonomous-multi-tool-support-agent--resolveops-integration",
  },
  {
    id: "02",
    code: "02",
    title: "Multimodal Invoice Extraction & Math Reconciliation",
    category: "Finance & Ops",
    summary:
      "Extracts PDF/image invoice line items via Gemini Vision, deterministically re-sums subtotal + tax in JavaScript to catch vendor overcharges, blocks duplicate invoice numbers in PostgreSQL, archives renamed files to Google Drive, and alerts Finance on discrepancies.",
    reliability: [
      "Deterministic JS arithmetic check (±$0.02 tolerance)",
      "Primary-key duplicate invoice blocking in Postgres",
      "Automated standardized Google Drive file archiving",
    ],
    stack: ["n8n", "Gemini Vision", "PostgreSQL", "Google Drive", "Gmail"],
    repoUrl: "https://github.com/dev-St0ic/n8n-ai-automations#project-2-automated-invoice--receipt-extraction--accounting-reconciliation",
  },
  {
    id: "01",
    code: "01",
    title: "B2B Lead Enrichment, ICP Scoring & HITL Follow-Up",
    category: "Sales",
    summary:
      "Scrapes inbound lead websites with fail-safe retries, scores ICP fit (1–10) with strict JSON Structured Outputs, upserts deduplicated records into PostgreSQL and Google Sheets, and drafts tailored Gmail follow-ups for Hot & Warm leads only.",
    reliability: [
      "Fail-safe HTTP retries (unreachable sites never crash runs)",
      "INSERT ... ON CONFLICT email deduplication",
      "Zero cold-email auto-sending (HITL Gmail drafts)",
    ],
    stack: ["n8n", "Gemini", "PostgreSQL", "Google Sheets", "Gmail Drafts"],
    repoUrl: "https://github.com/dev-St0ic/n8n-ai-automations#project-1-ai-lead-enrichment-scoring--instant-follow-up-engine",
  },
];

export const ENGINEERING_ARCHIVE = [
  {
    title: "ResolveOps — Hybrid RAG + MCP Support Platform",
    tag: "Next.js · pgvector · Redis · MCP",
    description:
      "Full-stack AI customer support & refund ops dashboard featuring PostgreSQL pgvector Hybrid RAG search, webhook ticket ingestion, and Model Context Protocol integration.",
    url: "https://github.com/dev-St0ic/ResolveOps",
  },
  {
    title: "AgriSys — Agriculture Operations Platform",
    tag: "Laravel · PHP · MySQL · Blade",
    description:
      "Full-stack Laravel web application built for agricultural records, inventory workflows, and operational reporting.",
    url: "https://github.com/dev-St0ic/AgriSys",
  },
  {
    title: "Hotel-Management — Event-Driven Microservices",
    tag: "Python · Apache Kafka · EDA",
    description:
      "Event-driven hotel reservation and room-state backend architecture built on Python and Apache Kafka message streaming.",
    url: "https://github.com/dev-St0ic/Hotel-Management",
  },
];

export const CORE_STACK = [
  {
    group: "AI & Automation",
    items: [
      "n8n (Self-Hosted)",
      "Gemini Live Voice API",
      "Gemini Vision & Audio",
      "Hybrid RAG (pgvector)",
      "MCP",
      "Webhook Orchestration",
    ],
  },
  {
    group: "Full-Stack & Mobile",
    items: [
      "TypeScript",
      "Next.js 15 / React",
      "React Native / Expo",
      "Laravel / PHP",
      "Node.js REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    group: "Data & Infrastructure",
    items: [
      "PostgreSQL / Neon",
      "MySQL",
      "Drizzle ORM",
      "Docker & Compose",
      "Vercel",
      "Cloudflare Tunnels",
    ],
  },
];
