"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Lock,
  Mail,
  Moon,
  Smartphone,
  Sun,
  X,
} from "lucide-react";
import React, { useState } from "react";
import {
  CORE_STACK,
  ENGINEERING_ARCHIVE,
  N8N_SYSTEMS,
  PROFILE,
  PROOF_METRICS,
} from "@/data/portfolio";

type N8nFilter = "All" | "AI Agents & Voice" | "Finance & Ops" | "Sales";

const SNAPLEDGER_SCREENS = [
  { key: "ledger", label: "Ledger", src: "/screenshots/snapledger-ledger.png" },
  { key: "scan", label: "Viewfinder", src: "/screenshots/snapledger-scan.png" },
  { key: "approvals", label: "Approvals", src: "/screenshots/snapledger-approvals.png" },
] as const;

export function PortfolioView() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [n8nFilter, setN8nFilter] = useState<N8nFilter>("All");
  const [snapTab, setSnapTab] = useState<"ledger" | "scan" | "approvals">("ledger");
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  const filteredSystems =
    n8nFilter === "All"
      ? N8N_SYSTEMS
      : N8N_SYSTEMS.filter((s) => s.category === n8nFilter);

  const activeSnapScreen =
    SNAPLEDGER_SCREENS.find((s) => s.key === snapTab) ?? SNAPLEDGER_SCREENS[0];

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--bg)", color: "var(--ink)" }}
    >
      {/* Top Hairline Navigation */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md"
        style={{
          backgroundColor:
            theme === "light" ? "rgba(247, 247, 245, 0.88)" : "rgba(17, 17, 16, 0.88)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold tracking-tight"
              style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
            >
              JR
            </span>
            <span className="text-sm font-bold tracking-tight">{PROFILE.name}</span>
          </a>

          <nav
            className="hidden items-center gap-6 text-xs font-medium md:flex"
            style={{ color: "var(--ink-muted)" }}
          >
            <a href="#flagships" className="transition hover:opacity-75">
              Live Products
            </a>
            <a href="#automations" className="transition hover:opacity-75">
              n8n Systems
            </a>
            <a href="#experience" className="transition hover:opacity-75">
              Experience
            </a>
            <a href="#contact" className="transition hover:opacity-75">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--ink-secondary)",
              }}
            >
              {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-90"
              style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        {/* Editorial Hero */}
        <section className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--ink-secondary)",
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--emerald)" }}
            />
            <span>{PROFILE.availability}</span>
            <span style={{ color: "var(--ink-faint)" }}>·</span>
            <span className="font-mono-tabular text-[11px]" style={{ color: "var(--ink-muted)" }}>
              Manila UTC+8
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-5xl">
            {PROFILE.headline}
          </h1>

          <p
            className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--ink-secondary)" }}
          >
            {PROFILE.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href="https://frontdesk-ai-woad.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
              style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
            >
              <span>Try FrontDesk AI Live</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="https://snapledger-mobile.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-semibold transition hover:opacity-80"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-strong)",
                color: "var(--ink)",
              }}
            >
              <Smartphone className="h-4 w-4" />
              <span>Try SnapLedger Mobile</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition hover:opacity-80"
              style={{
                backgroundColor: "transparent",
                borderColor: "var(--border)",
                color: "var(--ink-secondary)",
              }}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" style={{ color: "var(--emerald)" }} />
                  <span>Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Mercury-Style Proof Strip */}
        <section
          className="mt-12 grid grid-cols-2 overflow-hidden rounded-2xl border sm:grid-cols-4"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          {PROOF_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className="p-5"
              style={{
                borderRight: idx < PROOF_METRICS.length - 1 ? "1px solid var(--border)" : "none",
                borderBottom: idx < 2 ? "1px solid var(--border)" : "none",
              }}
            >
              <div className="font-mono-tabular text-lg font-bold tracking-tight sm:text-xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs" style={{ color: "var(--ink-muted)" }}>
                {item.label}
              </div>
            </div>
          ))}
        </section>

        {/* Flagship Live Products */}
        <section id="flagships" className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4 border-b pb-4" style={{ borderColor: "var(--border)" }}>
            <div>
              <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest" style={{ color: "var(--ink-muted)" }}>
                01 / Live Flagship Products
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Deployed web &amp; mobile AI systems
              </h2>
            </div>
            <span className="hidden text-xs sm:inline" style={{ color: "var(--ink-muted)" }}>
              Click any live link to test immediately
            </span>
          </div>

          <div className="space-y-8">
            {/* Flagship 1: FrontDesk AI */}
            <article
              className="overflow-hidden rounded-2xl border"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: "var(--emerald-bg)",
                          borderColor: "var(--emerald-border)",
                          color: "var(--emerald)",
                        }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--emerald)" }} />
                        Live on Vercel + Neon
                      </span>
                      <span className="font-mono-tabular text-[11px]" style={{ color: "var(--ink-faint)" }}>
                        Voice AI · Omnichannel SaaS
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold tracking-tight">FrontDesk AI</h3>
                    <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                      Real-time AI voice receptionist &amp; multi-industry booking SaaS. Visitors speak directly with Mia in the browser via Gemini Live WebSockets (ephemeral tokens) or message via Telegram voice notes — with live double-booking prevention and bidirectional n8n sync.
                    </p>

                    <ul className="mt-5 space-y-2 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--ink)" }} />
                        <span>
                          <strong>Zero race conditions:</strong> PostgreSQL partial unique index blocks concurrent double-bookings across Voice, Web, and Telegram.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--ink)" }} />
                        <span>
                          <strong>End-to-end automation bridge:</strong> Dispatches live confirmation &amp; cancellation webhooks to n8n (`04c`) for Google Calendar, Gmail, and 24h reminders.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--ink)" }} />
                        <span>
                          <strong>Secure ephemeral tokens:</strong> Server mints short-lived `v1alpha` tokens so API keys never touch the browser.
                        </span>
                      </li>
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {["Next.js 15", "TypeScript", "Gemini Live Voice", "Neon Postgres", "Drizzle ORM", "n8n + Telegram"].map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tabular rounded-md border px-2 py-0.5 text-[11px]"
                          style={{
                            backgroundColor: "var(--surface-subtle)",
                            borderColor: "var(--border)",
                            color: "var(--ink-secondary)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                    <a
                      href="https://frontdesk-ai-woad.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition hover:opacity-90"
                      style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://github.com/dev-St0ic/frontdesk-ai"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition hover:opacity-80"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--ink)",
                      }}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>

                <div
                  className="flex items-center justify-center p-5 sm:p-7 lg:col-span-6"
                  style={{
                    backgroundColor: "var(--surface-subtle)",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: "/screenshots/frontdesk-ai.jpg",
                        title: "FrontDesk AI — Live Booking & Voice Receptionist Dashboard",
                      })
                    }
                    className="group overflow-hidden rounded-xl border text-left transition hover:opacity-95"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    <img
                      src="/screenshots/frontdesk-ai.jpg"
                      alt="FrontDesk AI dashboard"
                      className="h-auto w-full object-cover"
                    />
                  </button>
                </div>
              </div>
            </article>

            {/* Flagship 2: SnapLedger Mobile */}
            <article
              className="overflow-hidden rounded-2xl border"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: "var(--emerald-bg)",
                          borderColor: "var(--emerald-border)",
                          color: "var(--emerald)",
                        }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--emerald)" }} />
                        Live Web + Android APK
                      </span>
                      <span className="font-mono-tabular text-[11px]" style={{ color: "var(--ink-faint)" }}>
                        React Native · Fintech OCR
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold tracking-tight">SnapLedger Mobile</h3>
                    <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                      Cross-platform mobile receipt scanner &amp; expense approval app built with React Native + Expo. Employees capture paper receipts or Grab/GCash screenshots; n8n + Gemini Vision extracts 12% VAT, line items, and policy flags (spend cap / alcohol) into PostgreSQL with one-tap manager approvals.
                    </p>

                    <ul className="mt-5 space-y-2 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--ink)" }} />
                        <span>
                          <strong>Zero secrets in mobile bundle:</strong> All Gemini Vision OCR, Postgres queries, and Gmail alerts run server-side inside n8n (`05a`/`05b`).
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--ink)" }} />
                        <span>
                          <strong>Silent runtime discovery:</strong> Mobile APK &amp; Web automatically discover the active automation endpoint from Neon config with offline fallback.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--ink)" }} />
                        <span>
                          <strong>Dual-role demo mode:</strong> Toggle between Staff &amp; Manager on one device to test scanning, policy flagging, and approval notifications.
                        </span>
                      </li>
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {["React Native", "Expo SDK 58", "TypeScript", "Gemini Vision OCR", "n8n", "PostgreSQL", "Android APK"].map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tabular rounded-md border px-2 py-0.5 text-[11px]"
                          style={{
                            backgroundColor: "var(--surface-subtle)",
                            borderColor: "var(--border)",
                            color: "var(--ink-secondary)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                    <a
                      href="https://snapledger-mobile.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition hover:opacity-90"
                      style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
                    >
                      <span>Open Web Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://expo.dev/accounts/st0icc/projects/snapledger-mobile/builds/9d56ffe9-b6c1-4745-b69f-c21d507fd939"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition hover:opacity-80"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--ink)",
                      }}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Android APK</span>
                    </a>
                    <a
                      href="https://github.com/dev-St0ic/snapledger-mobile"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition hover:opacity-80"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>

                {/* Interactive Mobile Screen Switcher */}
                <div
                  className="flex flex-col items-center justify-center gap-4 p-6 sm:p-7 lg:col-span-6"
                  style={{
                    backgroundColor: "var(--surface-subtle)",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <div
                    className="inline-flex rounded-full border p-1 text-xs"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    {SNAPLEDGER_SCREENS.map((tab) => {
                      const active = snapTab === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setSnapTab(tab.key)}
                          className="rounded-full px-3 py-1 font-semibold transition"
                          style={{
                            backgroundColor: active ? "var(--btn-bg)" : "transparent",
                            color: active ? "var(--btn-ink)" : "var(--ink-muted)",
                          }}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: activeSnapScreen.src,
                        title: `SnapLedger Mobile — ${activeSnapScreen.label}`,
                      })
                    }
                    className="overflow-hidden rounded-2xl border shadow-sm transition hover:opacity-95"
                    style={{ borderColor: "var(--border-strong)", maxWidth: 255 }}
                  >
                    <img
                      src={activeSnapScreen.src}
                      alt={`SnapLedger ${activeSnapScreen.label}`}
                      className="h-auto w-full object-contain"
                    />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* n8n AI Automation Systems */}
        <section id="automations" className="mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-4" style={{ borderColor: "var(--border)" }}>
            <div>
              <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest" style={{ color: "var(--ink-muted)" }}>
                02 / Self-Hosted n8n Engineering
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                5 production systems · 8 workflows
              </h2>
            </div>

            <a
              href="https://github.com/dev-St0ic/n8n-ai-automations"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
              style={{ color: "var(--ink-secondary)" }}
            >
              <span>Inspect all JSON blueprints on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Clean Underlined Filter Tabs */}
          <div className="mb-6 flex flex-wrap gap-5 border-b text-xs font-semibold" style={{ borderColor: "var(--border)" }}>
            {(["All", "AI Agents & Voice", "Finance & Ops", "Sales"] as N8nFilter[]).map((cat) => {
              const active = n8nFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setN8nFilter(cat)}
                  className="pb-2.5 transition"
                  style={{
                    color: active ? "var(--ink)" : "var(--ink-muted)",
                    borderBottom: active ? "2px solid var(--ink)" : "2px solid transparent",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredSystems.map((sys) => (
              <article
                key={sys.id}
                className="flex flex-col justify-between rounded-2xl border p-6"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tabular rounded-md border px-2 py-0.5 text-[11px] font-semibold"
                      style={{
                        backgroundColor: "var(--surface-subtle)",
                        borderColor: "var(--border)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      Workflow {sys.code}
                    </span>
                    <span className="text-[11px] font-medium" style={{ color: "var(--ink-muted)" }}>
                      {sys.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold tracking-tight">{sys.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed sm:text-[13px]" style={{ color: "var(--ink-secondary)" }}>
                    {sys.summary}
                  </p>

                  {sys.screenshot ? (
                    <button
                      type="button"
                      onClick={() => setLightbox({ src: sys.screenshot!, title: sys.title })}
                      className="mt-4 block w-full overflow-hidden rounded-xl border transition hover:opacity-90"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <img
                        src={sys.screenshot}
                        alt={sys.title}
                        className="h-36 w-full object-cover object-left"
                      />
                    </button>
                  ) : null}

                  <ul className="mt-4 space-y-1.5 text-xs" style={{ color: "var(--ink-muted)" }}>
                    {sys.reliability.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--emerald)" }} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                  <div className="flex flex-wrap gap-1.5">
                    {sys.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tabular text-[10.5px]"
                        style={{ color: "var(--ink-faint)" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={sys.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold hover:underline"
                  >
                    <span>Blueprint</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Production Experience (NDA) & Engineering Archive */}
        <section id="experience" className="mt-24">
          <div className="mb-8 border-b pb-4" style={{ borderColor: "var(--border)" }}>
            <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest" style={{ color: "var(--ink-muted)" }}>
              03 / Production Engineering &amp; Archive
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Software engineering background
            </h2>
          </div>

          {/* NDA Work Experience Card */}
          <div
            className="rounded-2xl border p-6 sm:p-8"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>
                  <Lock className="h-3.5 w-3.5" />
                  <span>Production Work Experience · Source &amp; UI Confidential (NDA)</span>
                </div>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight">
                  Software Developer — Internal HRIS &amp; CRM Business Platforms
                </h3>
              </div>
              <span
                className="font-mono-tabular rounded-full border px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--surface-subtle)",
                  borderColor: "var(--border)",
                  color: "var(--ink-secondary)",
                }}
              >
                Laravel · PHP · MySQL
              </span>
            </div>

            <ul className="mt-5 grid gap-3 text-sm leading-relaxed sm:grid-cols-2" style={{ color: "var(--ink-secondary)" }}>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--ink)" }} />
                <span>
                  Built and maintained production <strong>HRIS &amp; CRM modules</strong> in Laravel &amp; MySQL powering daily employee records, role-based access control (RBAC), and internal approval workflows.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--ink)" }} />
                <span>
                  Engineered relational database schemas, automated operational reporting/exports, and REST endpoints — bringing real backend discipline into AI &amp; n8n automation architecture.
                </span>
              </li>
            </ul>
          </div>

          {/* Open-Source Engineering Archive */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {ENGINEERING_ARCHIVE.map((repo) => (
              <a
                key={repo.title}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border p-5 transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[11px]" style={{ color: "var(--ink-muted)" }}>
                      {repo.tag}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--ink-faint)" }} />
                  </div>
                  <h4 className="mt-2.5 text-base font-bold tracking-tight">{repo.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {repo.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>
                  <Github className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                </span>
              </a>
            ))}
          </div>

          {/* Clean Stack Table (Zero Fake Skill Bars) */}
          <div
            className="mt-6 grid gap-6 rounded-2xl border p-6 sm:grid-cols-3"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            {CORE_STACK.map((col) => (
              <div key={col.group}>
                <h4 className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--ink-muted)" }}>
                  {col.group}
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {col.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border px-2.5 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--surface-subtle)",
                        borderColor: "var(--border)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section
          id="contact"
          className="mt-24 rounded-2xl border p-8 sm:p-10"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest" style={{ color: "var(--ink-muted)" }}>
                04 / Let&apos;s Build
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
                Hiring an AI Automation or Full-Stack Engineer?
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                Available for remote full-time roles with startups and agencies, as well as scoped n8n + AI workflow builds. Reach out directly and I&apos;ll reply within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
                style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition hover:opacity-80"
                style={{ borderColor: "var(--border-strong)", color: "var(--ink)" }}
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition hover:opacity-80"
                style={{ borderColor: "var(--border-strong)", color: "var(--ink)" }}
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 text-xs" style={{ color: "var(--ink-faint)" }}>
          <span>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.handle})
          </span>
          <span className="font-mono-tabular">Built with Next.js 15 · Deployed on Vercel</span>
        </footer>
      </main>

      {/* Clean Lightbox Modal for Inspecting Screenshots */}
      {lightbox ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border p-3"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2.5 flex items-center justify-between gap-4 px-2">
              <span className="text-xs font-semibold">{lightbox.title}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-full p-1 hover:opacity-70"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[78vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
