export const PROFILE = {
  name: "Jerald Reyes",
  handle: "@dev-St0ic",
  role: "AI Automation & Full-Stack Engineer",
  location: "Manila, Philippines (UTC+8)",
  availability: "Open to Remote Full-Time & Automation Builds",
  email: "jeraldgreyes.dev@gmail.com",
  github: "https://github.com/dev-St0ic",
  linkedin: "https://www.linkedin.com/in/jerald-reyes-775b52455/",
  headline: "Full-Stack Engineer. I Turn Manual Ops Into Live AI Systems.",
  subheadline:
    "Hi, I'm Jerald Reyes. I build production HRIS & CRM backends, self-hosted n8n workflows, voice AI web apps, and mobile OCR tools. Every project below runs on real databases and is open to test or inspect.",
};

export const PROOF_METRICS = [
  { value: "2 Live Apps", label: "Voice SaaS + Android APK" },
  { value: "7 Systems", label: "11 Self-Hosted n8n Workflows" },
  { value: "98% OCR", label: "Gemini Vision BIR Receipt Accuracy" },
  { value: "Backend Lead", label: "Production HRIS, ESS & CRM" },
];

export const STACK_MARQUEE_ITEMS = [
  "n8n Self-Hosted",
  "Stripe Webhooks (HMAC)",
  "HubSpot CRM API",
  "Notion API",
  "Discord Webhooks",
  "Google Gemini Live Voice",
  "Gemini Vision & Audio",
  "Meta Graph & Reels API",
  "Next.js 15",
  "React Native · Expo",
  "TypeScript",
  "Laravel · PHP",
  "PostgreSQL · Neon",
  "pgvector Hybrid RAG",
  "Drizzle ORM",
  "Docker Compose",
  "Model Context Protocol (MCP)",
  "Apache Kafka",
  "Telegram Bot API",
  "Google Calendar & Gmail API",
  "Vercel",
];

export interface SystemTelemetryRow {
  id: string;
  name: string;
  kind: string;
  status: string;
  href: string;
  external?: boolean;
}

export const HERO_SYSTEMS_LEDGER: SystemTelemetryRow[] = [
  {
    id: "frontdesk",
    name: "FrontDesk AI",
    kind: "Voice SaaS · Neon + n8n",
    status: "Live",
    href: "https://frontdesk-ai-woad.vercel.app/",
    external: true,
  },
  {
    id: "snapledger",
    name: "SnapLedger Mobile",
    kind: "Android APK · Vision OCR",
    status: "Live",
    href: "https://snapledger-mobile.vercel.app",
    external: true,
  },
  {
    id: "stripe-onboarding",
    name: "Workflow 08 · Stripe Onboarding",
    kind: "HMAC · Notion · HubSpot · Discord",
    status: "Active",
    href: "#automations",
  },
  {
    id: "hubspot-revops",
    name: "Workflow 07 · HubSpot RevOps",
    kind: "CRM Sync · Gemini · Error DLQ",
    status: "Active",
    href: "#automations",
  },
  {
    id: "facebook-reels",
    name: "Workflow 06 · Facebook & Reels",
    kind: "Drive → Gemini → Meta Reels API",
    status: "Active",
    href: "#automations",
  },
];

export interface ArchitectureStep {
  node: string;
  tech: string;
  detail: string;
  latency: string;
}

export interface ArchitectureTrace {
  id: "frontdesk" | "snapledger" | "reels";
  label: string;
  totalLatency: string;
  summary: string;
  steps: ArchitectureStep[];
}

export const ARCHITECTURE_TRACES: ArchitectureTrace[] = [
  {
    id: "frontdesk",
    label: "FrontDesk AI · Voice & Booking",
    totalLatency: "~548ms webhook sync",
    summary:
      "End-to-end flow from browser voice/Telegram message to atomic Neon Postgres slot lock and automated Calendar + Gmail triggers.",
    steps: [
      {
        node: "1. Voice / Telegram Intake",
        tech: "Gemini Live · Telegram Bot",
        detail:
          "Browser connects via server-minted v1alpha ephemeral token; Telegram voice notes (.oga) are transcribed verbatim via Gemini Audio.",
        latency: "Live Stream",
      },
      {
        node: "2. Atomic Slot Guard",
        tech: "Neon PostgreSQL · Drizzle",
        detail:
          "Partial unique index on (booking_date, start_time) WHERE status = 'confirmed' physically prevents double-booking race conditions.",
        latency: "42ms",
      },
      {
        node: "3. Bidirectional n8n Bridge",
        tech: "n8n 04a / 04c Webhook",
        detail:
          "Dispatches signed booking.confirmed and booking.cancelled events between Vercel dashboard and self-hosted n8n.",
        latency: "180ms",
      },
      {
        node: "4. Calendar, Gmail & 24h Cron",
        tech: "Google API · n8n 04b",
        detail:
          "Creates titled Google Calendar event, emails confirmation/cancellation, and queues idempotent 15-min 24h reminder check.",
        latency: "326ms",
      },
    ],
  },
  {
    id: "snapledger",
    label: "SnapLedger · Mobile OCR & Approvals",
    totalLatency: "~7.0s full OCR + DB",
    summary:
      "Mobile camera receipt capture through Base64-to-binary Gemini Vision OCR, spend-cap policy routing, and async Gmail notifications.",
    steps: [
      {
        node: "1. Mobile Camera Capture",
        tech: "React Native · Expo SDK 58",
        detail:
          "Compresses receipt photo to 1024px JPEG (0.72 quality) and discovers active n8n endpoint silently from Neon runtime config.",
        latency: "310ms",
      },
      {
        node: "2. Multimodal Vision OCR",
        tech: "n8n 05a · Gemini Vision",
        detail:
          "Converts Base64 to binary file and extracts merchant, date, line items, 12% VAT breakdown, and alcohol/policy flags at 98% accuracy.",
        latency: "4.8s",
      },
      {
        node: "3. Policy Engine & Postgres",
        tech: "JS Code Node · Postgres",
        detail:
          "Enforces configurable ₱5,000 cap, builds duplicate receipt fingerprint hash, assigns EXP-XXXX code, and responds immediately.",
        latency: "95ms",
      },
      {
        node: "4. Async Email & Manager Queue",
        tech: "n8n 05a / 05b · Gmail · Push",
        detail:
          "Auto-approved claims fire non-blocking Gmail confirmation; flagged claims route to Manager tab for 1-tap Approve/Decline sync.",
        latency: "Async",
      },
    ],
  },
  {
    id: "reels",
    label: "Workflow 06 · Reels Auto-Poster",
    totalLatency: "Daily 7:00 PM · Zero Typing",
    summary:
      "Hands-free daily publishing pipeline: scans Google Drive for queued videos/photos (falling back to 14 rotating pillars if empty), writes captions with Gemini, publishes via Meta's 3-step Reels API, logs to Sheets, and archives media.",
    steps: [
      {
        node: "1. Drive Queue & Fallback",
        tech: "Schedule · Google Drive",
        detail:
          "Scans drop folder with Always Output Data ON; detects .mp4/.png MIME type or rotates across 14 engineering pillars when empty.",
        latency: "340ms",
      },
      {
        node: "2. Structured AI Copywriter",
        tech: "Gemini 3.5 Flash-Lite · Code",
        detail:
          "Generates hook, mobile-spaced caption, CTA, and hashtags with Retry On Fail and resilient JSON extraction.",
        latency: "1.4s",
      },
      {
        node: "3. Multi-Format Meta Router",
        tech: "Switch · Meta Graph / Reels",
        detail:
          "Routes text (/me/feed), binary photos (/me/photos), or 3-step Reels upload (Init → rupload hosted file_url → Publish) via encrypted Header Auth.",
        latency: "3.2s",
      },
      {
        node: "4. Audit Log & Auto-Archive",
        tech: "Google Sheets · Drive Move",
        detail:
          "Appends Caption, PostID, and Timestamp to Sheets, then moves posted media into Posted/ subfolder for 100% deduplication.",
        latency: "420ms",
      },
    ],
  },
];

export interface N8nSystem {
  id: string;
  code: string;
  title: string;
  category: "AI Agents & Voice" | "Finance & Ops" | "Sales & Growth";
  summary: string;
  reliability: string[];
  stack: string[];
  screenshot?: string;
  repoUrl: string;
}

export const N8N_SYSTEMS: N8nSystem[] = [
  {
    id: "08",
    code: "08",
    title: "Stripe Payment → Automated Client Onboarding & Deal Closer",
    category: "Finance & Ops",
    summary:
      "13-node cryptographic payment-to-onboarding pipeline: verifies Stripe HMAC-SHA256 webhook signatures with a 5-minute replay window, enforces atomic PostgreSQL event idempotency (ON CONFLICT DO NOTHING), provisions a Google Drive client folder and Notion onboarding board, closes a HubSpot Deal as Closed Won, pings Discord, emails welcome links via Gmail, and writes full audit IDs to PostgreSQL.",
    reliability: [
      "HMAC-SHA256 signature verification + 5-min replay-attack guard",
      "Atomic Postgres stripe_event_id deduplication stops duplicate onboarding",
      "Fault-tolerant Discord alert + linked 07b Dead-Letter Error Queue",
    ],
    stack: ["n8n", "Stripe HMAC", "Notion API", "HubSpot CRM", "Discord", "PostgreSQL"],
    screenshot: "/screenshots/n8n-08.png",
    repoUrl:
      "https://github.com/dev-St0ic/n8n-ai-automations#project-8-stripe-payment--automated-client-onboarding--hubspot-deal-closer",
  },
  {
    id: "07",
    code: "07a · 07b",
    title: "HubSpot CRM Revenue-Ops Pipeline & Global Error DLQ",
    category: "Sales & Growth",
    summary:
      "End-to-end B2B RevOps pipeline that enriches inbound leads from company websites, scores ICP fit (1–10) with Gemini 3.5 Flash-Lite, upserts Contacts, Companies, and qualified Deals into HubSpot CRM via Service Key auth, drafts HITL Gmail follow-ups, audits into PostgreSQL, and catches failures via a dedicated Error Workflow & Dead-Letter Queue.",
    reliability: [
      "Dedicated 07b Error Monitor logs failures to Postgres DLQ + Gmail ops alert",
      "Idempotent HubSpot contact upsert + PostgreSQL email conflict upsert",
      "Tier-gated Deal creation & HITL Gmail drafts (icpScore >= 5 only)",
    ],
    stack: ["n8n", "HubSpot CRM", "Gemini 3.5", "PostgreSQL DLQ", "Gmail HITL"],
    screenshot: "/screenshots/n8n-07a.png",
    repoUrl:
      "https://github.com/dev-St0ic/n8n-ai-automations#project-7-hubspot-crm-revenue-ops-pipeline--global-error-monitor--dlq",
  },
  {
    id: "06",
    code: "06",
    title: "Zero-Typing Facebook Page & Reels Auto-Poster",
    category: "Sales & Growth",
    summary:
      "Scheduled daily publishing engine that scans a Google Drive drop folder for videos and images, rotates across 14 engineering content pillars when empty, writes structured captions with Gemini 3.5 Flash-Lite, routes Text, Photo, and 3-step Meta Reels API uploads, logs audit history to Google Sheets, and archives posted files automatically.",
    reliability: [
      "Always-Output-Data Drive queue + 14-pillar empty-folder fallback",
      "Encrypted Header Auth + Meta 3-step Reels upload API",
      "Closed-loop Sheets audit log & automatic Drive Posted/ archiving",
    ],
    stack: ["n8n", "Meta Graph & Reels API", "Gemini 3.5", "Google Drive", "Google Sheets"],
    screenshot: "/screenshots/n8n-06.png",
    repoUrl:
      "https://github.com/dev-St0ic/n8n-ai-automations#project-6-scheduled-multi-format-facebook-page-auto-poster--text-photos--reels",
  },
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
    repoUrl:
      "https://github.com/dev-St0ic/n8n-ai-automations#project-5-snapledger-mobile-ai-receipt-ocr--expense-approval-engine",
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
    repoUrl:
      "https://github.com/dev-St0ic/n8n-ai-automations#project-4-ai-omnichannel-booking-concierge-24h-reminders--frontdesk-ai-bridge",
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
    repoUrl:
      "https://github.com/dev-St0ic/n8n-ai-automations#project-3-autonomous-multi-tool-support-agent--resolveops-integration",
  },
  {
    id: "01",
    code: "01",
    title: "B2B Lead Enrichment, ICP Scoring & HITL Follow-Up",
    category: "Sales & Growth",
    summary:
      "Scrapes inbound lead websites with fail-safe retries, scores ICP fit (1–10) with strict JSON Structured Outputs, upserts deduplicated records into PostgreSQL and Google Sheets, and drafts tailored Gmail follow-ups for Hot & Warm leads only.",
    reliability: [
      "Fail-safe HTTP retries (unreachable sites never crash runs)",
      "INSERT ... ON CONFLICT email deduplication",
      "Zero cold-email auto-sending (HITL Gmail drafts)",
    ],
    stack: ["n8n", "Gemini", "PostgreSQL", "Google Sheets", "Gmail Drafts"],
    repoUrl:
      "https://github.com/dev-St0ic/n8n-ai-automations#project-1-ai-lead-enrichment-scoring--instant-follow-up-engine",
  },
];

export interface TechStackItem {
  id: string;
  name: string;
  category: "AI & Automation" | "Full-Stack & Mobile" | "Data & Infra";
  role: string;
  shippedIn: string[];
  proof: string;
}

export const TECH_STACK_EXPLORER: TechStackItem[] = [
  {
    id: "n8n",
    name: "n8n (Self-Hosted)",
    category: "AI & Automation",
    role: "Workflow & Agent Orchestration",
    shippedIn: ["FrontDesk AI", "SnapLedger Mobile", "n8n Portfolio (11 workflows)"],
    proof:
      "Built Stripe HMAC client onboarding (Notion, HubSpot, Drive, Discord), RevOps CRM pipelines with Postgres Dead-Letter Queues, multi-tool AI agents, Gmail HITL approvals, and Meta Reels automation.",
  },
  {
    id: "gemini",
    name: "Google Gemini API",
    category: "AI & Automation",
    role: "Live Voice, Vision OCR & Audio",
    shippedIn: ["FrontDesk AI", "SnapLedger Mobile", "n8n 01–07"],
    proof:
      "Integrated Gemini Live real-time WebSocket voice (v1alpha ephemeral tokens), 98%-accurate BIR receipt OCR, and Telegram voice-note transcription.",
  },
  {
    id: "crm-stripe-notion",
    name: "HubSpot, Stripe & Notion APIs",
    category: "AI & Automation",
    role: "RevOps CRM, HMAC Payments & Ops",
    shippedIn: ["Workflow 07a RevOps", "Workflow 08 Onboarding"],
    proof:
      "Integrated HubSpot Service Key CRM sync, Stripe HMAC-SHA256 webhook verification with 5-minute replay guards, Notion onboarding databases, and Discord team alerts.",
  },
  {
    id: "rag-mcp",
    name: "Hybrid RAG & MCP",
    category: "AI & Automation",
    role: "Grounded Retrieval & Tool Protocol",
    shippedIn: ["ResolveOps", "n8n Support Agent 03"],
    proof:
      "Engineered PostgreSQL pgvector hybrid semantic + keyword search and Model Context Protocol endpoints for verified refund & SLA citation.",
  },
  {
    id: "nextjs",
    name: "Next.js 15 & TypeScript",
    category: "Full-Stack & Mobile",
    role: "Full-Stack Web Apps & APIs",
    shippedIn: ["FrontDesk AI", "ResolveOps", "Portfolio"],
    proof:
      "Built App Router SaaS dashboards, secure webhook APIs, real-time audio worklet bridges, and strict end-to-end TypeScript codebases.",
  },
  {
    id: "expo",
    name: "React Native & Expo",
    category: "Full-Stack & Mobile",
    role: "Cross-Platform Mobile (Android APK + Web)",
    shippedIn: ["SnapLedger Mobile"],
    proof:
      "Shipped a standalone Expo EAS Android APK + responsive web preview with camera capture, image compression, haptics, and offline AsyncStorage.",
  },
  {
    id: "laravel",
    name: "PHP & Laravel",
    category: "Full-Stack & Mobile",
    role: "Production Enterprise Backend",
    shippedIn: ["Enterprise HRIS / ESS / CRM (NDA)", "AgriSys"],
    proof:
      "Led backend & database architecture for production HRIS, mobile-first ESS, biometric DTR computation, leave ledgers, RBAC/ACL security, and CRM modules.",
  },
  {
    id: "webhooks-apis",
    name: "REST APIs & Webhooks",
    category: "Full-Stack & Mobile",
    role: "Event-Driven Integrations & Auth",
    shippedIn: ["FrontDesk AI", "SnapLedger", "n8n 03–08"],
    proof:
      "Built signed bidirectional webhooks, OAuth2 production flows, encrypted Header Auth for Meta 3-step Reels uploads, and clean API contracts across services.",
  },
  {
    id: "postgres",
    name: "PostgreSQL / Neon / Drizzle",
    category: "Data & Infra",
    role: "Transactional Data & Concurrency Safety",
    shippedIn: ["FrontDesk AI", "SnapLedger", "ResolveOps", "n8n 01–08"],
    proof:
      "Used partial unique indexes to stop double-booking race conditions, JSONB line-item storage, pgvector embeddings, and serverless Neon pooling.",
  },
  {
    id: "dlq-idempotency",
    name: "Dead-Letter Queues & Audit SQL",
    category: "Data & Infra",
    role: "Error Recovery & Deduplication",
    shippedIn: ["Workflow 07b Error DLQ", "Workflow 08 Onboarding"],
    proof:
      "Designed atomic ON CONFLICT DO NOTHING event locks and a global Postgres Dead-Letter Queue (n8n_dead_letter_queue) with ops email alerting.",
  },
  {
    id: "docker",
    name: "Docker & Cloudflare Tunnels",
    category: "Data & Infra",
    role: "Self-Hosted Infrastructure & Sync",
    shippedIn: ["n8n Stack", "ResolveOps", "SnapLedger Auto-Sync"],
    proof:
      "Containerized Postgres, Redis, and n8n with automated PowerShell startup & silent Neon runtime tunnel discovery across Vercel and mobile APK.",
  },
  {
    id: "kafka",
    name: "Python & Apache Kafka",
    category: "Data & Infra",
    role: "Event-Driven Architecture",
    shippedIn: ["Hotel-Management"],
    proof:
      "Designed decoupled producer/consumer event streams for real-time hotel booking and room-state orchestration.",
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
