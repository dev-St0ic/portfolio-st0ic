"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Cpu,
  Database,
  Download,
  Expand,
  FileText,
  Github,
  Layers,
  Linkedin,
  Lock,
  Mail,
  Moon,
  Play,
  Search,
  Smartphone,
  Sun,
  Terminal,
  Workflow,
  X,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import {
  ARCHITECTURE_TRACES,
  ENGINEERING_ARCHIVE,
  HERO_SYSTEMS_LEDGER,
  N8N_SYSTEMS,
  PROFILE,
  PROOF_METRICS,
  STACK_MARQUEE_ITEMS,
  TECH_STACK_EXPLORER,
  type TechStackItem,
} from "@/data/portfolio";

type N8nFilter = "All" | "AI Agents & Voice" | "Finance & Ops" | "Sales & Growth";
type StackFilter = "All" | TechStackItem["category"];
type TraceId = "frontdesk" | "snapledger" | "reels";

const NAV_ITEMS = [
  { id: "flagships", label: "Live Products" },
  { id: "architecture", label: "Architecture" },
  { id: "automations", label: "n8n Systems" },
  { id: "stack", label: "Tech Stack" },
  { id: "experience", label: "Experience" },
] as const;

const SNAPLEDGER_SCREENS = [
  { key: "ledger", label: "Ledger", src: "/screenshots/snapledger-ledger.png" },
  { key: "scan", label: "Viewfinder", src: "/screenshots/snapledger-scan.png" },
  { key: "approvals", label: "Approvals", src: "/screenshots/snapledger-approvals.png" },
] as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function getStackCategoryIcon(cat: TechStackItem["category"]) {
  if (cat === "AI & Automation") return Workflow;
  if (cat === "Full-Stack & Mobile") return Layers;
  return Database;
}

interface CommandItem {
  id: string;
  group: "Navigate" | "Live Demos" | "Actions";
  label: string;
  hint: string;
  run: () => void;
}

export function PortfolioView() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [activeNav, setActiveNav] = useState<string>("flagships");
  const [manilaTime, setManilaTime] = useState<string>("");

  const [n8nFilter, setN8nFilter] = useState<N8nFilter>("All");
  const [stackFilter, setStackFilter] = useState<StackFilter>("All");
  const [selectedTechId, setSelectedTechId] = useState<string>("n8n");
  const [snapTab, setSnapTab] = useState<"ledger" | "scan" | "approvals">("ledger");

  // Interactive Architecture Tracer state
  const [traceId, setTraceId] = useState<TraceId>("frontdesk");
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [isPlayingTrace, setIsPlayingTrace] = useState<boolean>(false);

  // Command Palette & Lightbox state
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);
  const [cmdQuery, setCmdQuery] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Live Manila UTC+8 Clock
  useEffect(() => {
    const formatClock = () => {
      try {
        return new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        return "UTC+8";
      }
    };
    setManilaTime(formatClock());
    const id = setInterval(() => setManilaTime(formatClock()), 30000);
    return () => clearInterval(id);
  }, []);

  // Scroll-Spy for Sticky Navbar
  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcuts: Cmd/Ctrl+K for Command Palette, Esc to close modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setLightbox(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activeTrace =
    ARCHITECTURE_TRACES.find((t) => t.id === traceId) ?? ARCHITECTURE_TRACES[0];

  // Auto-step trace animation when user clicks "Trace Flow"
  useEffect(() => {
    if (!isPlayingTrace) return;
    const timer = setInterval(() => {
      setActiveStepIdx((prev) => {
        if (prev >= activeTrace.steps.length - 1) {
          setIsPlayingTrace(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1150);
    return () => clearInterval(timer);
  }, [isPlayingTrace, activeTrace.steps.length]);

  function handleSelectTrace(nextId: TraceId) {
    setTraceId(nextId);
    setActiveStepIdx(0);
    setIsPlayingTrace(true);
  }

  function handleReplayTrace() {
    setActiveStepIdx(0);
    setIsPlayingTrace(true);
  }

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  const commandItems: CommandItem[] = useMemo(
    () => [
      {
        id: "demo-frontdesk",
        group: "Live Demos",
        label: "Open FrontDesk AI Live Demo",
        hint: "Voice SaaS",
        run: () => window.open("https://frontdesk-ai-woad.vercel.app/", "_blank"),
      },
      {
        id: "demo-snapledger",
        group: "Live Demos",
        label: "Open SnapLedger Mobile Web Demo",
        hint: "OCR App",
        run: () => window.open("https://snapledger-mobile.vercel.app", "_blank"),
      },
      {
        id: "demo-apk",
        group: "Live Demos",
        label: "Download SnapLedger Android APK",
        hint: "Expo EAS",
        run: () =>
          window.open(
            "https://expo.dev/accounts/st0icc/projects/snapledger-mobile/builds/9d56ffe9-b6c1-4745-b69f-c21d507fd939",
            "_blank"
          ),
      },
      {
        id: "demo-resume",
        group: "Live Demos",
        label: "View 1-Page ATS Resume PDF",
        hint: "PDF",
        run: () => window.open("/Jerald-Reyes-Resume.pdf", "_blank"),
      },
      ...NAV_ITEMS.map((nav) => ({
        id: `nav-${nav.id}`,
        group: "Navigate" as const,
        label: `Jump to ${nav.label}`,
        hint: `#${nav.id}`,
        run: () => {
          document.getElementById(nav.id)?.scrollIntoView({ behavior: "smooth" });
        },
      })),
      {
        id: "action-email",
        group: "Actions",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        run: () => {
          void handleCopyEmail();
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Canvas Mode" : "Switch to n8n Dark Canvas Mode",
        hint: "Theme",
        run: () => toggleTheme(),
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub (@dev-St0ic)",
        hint: "External",
        run: () => window.open(PROFILE.github, "_blank"),
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "External",
        run: () => window.open(PROFILE.linkedin, "_blank"),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme]
  );

  const filteredCommands = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return commandItems;
    return commandItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [cmdQuery, commandItems]);

  const filteredSystems =
    n8nFilter === "All"
      ? N8N_SYSTEMS
      : N8N_SYSTEMS.filter((s) => s.category === n8nFilter);

  const filteredStack =
    stackFilter === "All"
      ? TECH_STACK_EXPLORER
      : TECH_STACK_EXPLORER.filter((item) => item.category === stackFilter);

  const selectedTech =
    TECH_STACK_EXPLORER.find((item) => item.id === selectedTechId) ??
    filteredStack[0] ??
    TECH_STACK_EXPLORER[0];

  const activeSnapScreen =
    SNAPLEDGER_SCREENS.find((s) => s.key === snapTab) ?? SNAPLEDGER_SCREENS[0];

  const traceProgressPct =
    activeTrace.steps.length > 1
      ? (activeStepIdx / (activeTrace.steps.length - 1)) * 100
      : 100;

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--bg)", color: "var(--ink)" }}
    >
      {/* Top Sticky Navbar + Scroll-Spy + Razor-Thin Progress Bar */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md"
        style={{
          backgroundColor:
            theme === "dark" ? "rgba(17, 17, 20, 0.88)" : "rgba(250, 248, 246, 0.88)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="group flex items-center gap-2.5">
            <motion.span
              whileHover={{ rotate: -4, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold tracking-tight"
              style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
            >
              JR
            </motion.span>
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-bold tracking-tight">{PROFILE.name}</span>
              <span
                className="font-mono-tabular hidden text-[11px] sm:inline"
                style={{ color: "var(--ink-faint)" }}
              >
                {PROFILE.handle}
              </span>
            </div>
          </a>

          <nav
            className="hidden items-center gap-5 text-xs font-medium lg:flex"
            style={{ color: "var(--ink-muted)" }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="relative py-1 transition-colors"
                  style={{ color: isActive ? "var(--ink)" : "var(--ink-muted)" }}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavDot"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute bottom-[-3px] left-0 right-0 h-[1.5px]"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setCmdQuery("");
                setCmdOpen(true);
              }}
              aria-label="Open command palette"
              className="hidden items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium transition hover:opacity-80 sm:inline-flex"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--ink-muted)",
              }}
            >
              <Command className="h-3 w-3" />
              <span className="font-mono-tabular">K</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--ink-secondary)",
              }}
            >
              {theme === "light" ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </motion.button>

            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:opacity-80 sm:inline-flex"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-strong)",
                color: "var(--ink)",
              }}
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              href="/Jerald-Reyes-Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:opacity-80 sm:inline-flex"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-strong)",
                color: "var(--ink)",
              }}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition"
              style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </motion.a>
          </div>
        </div>

        {/* Hairline Reading Progress */}
        <motion.div
          className="h-[2px] origin-left"
          style={{ scaleX, backgroundColor: "var(--accent)" }}
        />
      </header>

      {/* Split Editorial Hero Canvas */}
      <div className="editorial-grid-bg border-b" style={{ borderColor: "var(--border)" }}>
        <div id="top" className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Editorial Narrative */}
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <div
                className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--ink-secondary)",
                }}
              >
                <span
                  className="live-pulse h-2 w-2 rounded-full"
                  style={{ backgroundColor: "var(--emerald)" }}
                />
                <span>{PROFILE.availability}</span>
                <span style={{ color: "var(--ink-faint)" }}>·</span>
                <span
                  className="font-mono-tabular text-[11px]"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Manila {manilaTime ? `· ${manilaTime}` : "UTC+8"}
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-[3.35rem]">
                <span className="block">Full-Stack Engineer.</span>
                <span className="mt-1 block" style={{ color: "var(--ink-muted)" }}>
                  I Turn Manual Ops Into{" "}
                  <span style={{ color: "var(--accent)" }}>Live AI Systems.</span>
                </span>
              </h1>

              <p
                className="mt-5 max-w-xl text-base leading-relaxed sm:text-[17px]"
                style={{ color: "var(--ink-secondary)" }}
              >
                {PROFILE.subheadline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://frontdesk-ai-woad.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition"
                  style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
                >
                  <span>Try FrontDesk AI Live</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://snapledger-mobile.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-semibold transition"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border-strong)",
                    color: "var(--ink)",
                  }}
                >
                  <Smartphone className="h-4 w-4" />
                  <span>SnapLedger Mobile</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href="/Jerald-Reyes-Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition hover:opacity-80"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border-strong)",
                    color: "var(--ink)",
                  }}
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume PDF</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition hover:opacity-80"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border-strong)",
                    color: "var(--ink)",
                  }}
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border)",
                    color: "var(--ink-secondary)",
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" style={{ color: "var(--emerald)" }} />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.section>

            {/* Right Tactile Systems Ledger Card */}
            <motion.aside
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05, ease: EASE_OUT }}
              className="lg:col-span-5"
            >
              <div className="editorial-card overflow-hidden rounded-2xl border">
                <div
                  className="flex items-center justify-between border-b px-5 py-3.5"
                  style={{
                    backgroundColor: "var(--surface-elevated)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5" style={{ color: "var(--ink-muted)" }} />
                    <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider">
                      Shipped Systems Ledger
                    </span>
                  </div>
                  <span
                    className="font-mono-tabular inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                    style={{
                      backgroundColor: "var(--emerald-bg)",
                      borderColor: "var(--emerald-border)",
                      color: "var(--emerald)",
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "var(--emerald)" }}
                    />
                    Verified Live
                  </span>
                </div>

                <div className="divide-y" style={{ borderColor: "var(--border)" }}>
                  {HERO_SYSTEMS_LEDGER.map((row) => (
                    <a
                      key={row.id}
                      href={row.href}
                      target={row.external ? "_blank" : undefined}
                      rel={row.external ? "noreferrer" : undefined}
                      className="group flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.025]"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm font-bold tracking-tight">
                          <span className="truncate">{row.name}</span>
                        </div>
                        <div
                          className="font-mono-tabular mt-0.5 truncate text-[11px]"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {row.kind}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          className="font-mono-tabular rounded-md border px-2 py-0.5 text-[10.5px] font-semibold"
                          style={{
                            backgroundColor: "var(--surface-subtle)",
                            borderColor: "var(--border)",
                            color: "var(--ink-secondary)",
                          }}
                        >
                          {row.status}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: "var(--ink-faint)" }}
                        />
                      </div>
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCmdQuery("");
                    setCmdOpen(true);
                  }}
                  className="flex w-full items-center justify-between border-t px-5 py-3 text-left text-[11px] transition hover:opacity-80"
                  style={{
                    backgroundColor: "var(--surface-subtle)",
                    borderColor: "var(--border)",
                    color: "var(--ink-muted)",
                  }}
                >
                  <span>Quick Jump · Search Demos, Stack &amp; Actions</span>
                  <span
                    className="font-mono-tabular rounded border px-1.5 py-0.5 text-[10px] font-semibold"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border-strong)",
                      color: "var(--ink)",
                    }}
                  >
                    ⌘K
                  </span>
                </button>
              </div>
            </motion.aside>
          </div>

          {/* Mercury-Style Proof Strip */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1, ease: EASE_OUT }}
            className="editorial-card mt-11 grid grid-cols-2 divide-x divide-y overflow-hidden rounded-2xl border sm:grid-cols-4 sm:divide-y-0"
            style={{ borderColor: "var(--border)" }}
          >
            {PROOF_METRICS.map((item) => (
              <div
                key={item.label}
                className="p-5 transition-colors"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="font-mono-tabular text-lg font-bold tracking-tight sm:text-xl">
                  {item.value}
                </div>
                <div className="mt-1 text-xs" style={{ color: "var(--ink-muted)" }}>
                  {item.label}
                </div>
              </div>
            ))}
          </motion.section>
        </div>
      </div>

      {/* Calm Monochrome Tech Stack Marquee (Pauses on Hover) */}
      <div
        className="marquee-wrap border-b py-3.5"
        style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="marquee-mask mx-auto max-w-6xl overflow-hidden">
          <div className="marquee-track gap-3">
            {[...STACK_MARQUEE_ITEMS, ...STACK_MARQUEE_ITEMS].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="font-mono-tabular inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium whitespace-nowrap"
                style={{
                  backgroundColor: "var(--surface-subtle)",
                  borderColor: "var(--border)",
                  color: "var(--ink-secondary)",
                }}
              >
                <span
                  className="h-1 w-1 rounded-full"
                  style={{ backgroundColor: "var(--ink-faint)" }}
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8">
        {/* Section 01: Flagship Live Products */}
        <section id="flagships">
          <div
            className="mb-8 flex items-end justify-between gap-4 border-b pb-4"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <p
                className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                01 / Live Flagship Products
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Deployed Web &amp; Mobile AI Systems
              </h2>
            </div>
            <span className="hidden text-xs sm:inline" style={{ color: "var(--ink-muted)" }}>
              Click any live link or expand previews
            </span>
          </div>

          <div className="space-y-8">
            {/* Flagship 1: FrontDesk AI with Browser Chrome */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="editorial-card overflow-hidden rounded-2xl border"
            >
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: "var(--emerald-bg)",
                          borderColor: "var(--emerald-border)",
                          color: "var(--emerald)",
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--emerald)" }}
                        />
                        Live on Vercel + Neon
                      </span>
                      <span
                        className="font-mono-tabular text-[11px]"
                        style={{ color: "var(--ink-faint)" }}
                      >
                        Voice AI · Omnichannel SaaS
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold tracking-tight">FrontDesk AI</h3>
                    <p
                      className="mt-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      Real-time AI voice receptionist &amp; multi-industry booking SaaS. Visitors
                      speak directly with Mia in the browser via Gemini Live WebSockets (ephemeral
                      tokens) or message via Telegram voice notes — with live double-booking
                      prevention and bidirectional n8n sync.
                    </p>

                    <ul
                      className="mt-5 space-y-2 text-xs leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      <li className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                        <span>
                          <strong>Zero Race Conditions:</strong> PostgreSQL partial unique index
                          blocks concurrent double-bookings across Voice, Web, and Telegram.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                        <span>
                          <strong>End-to-End Automation Bridge:</strong> Dispatches live
                          confirmation &amp; cancellation webhooks to n8n (04c) for Google Calendar,
                          Gmail, and 24h reminders.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                        <span>
                          <strong>Secure Ephemeral Tokens:</strong> Server mints short-lived
                          v1alpha tokens so API keys never touch the browser.
                        </span>
                      </li>
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {[
                        "Next.js 15",
                        "TypeScript",
                        "Gemini Live Voice",
                        "Neon Postgres",
                        "Drizzle ORM",
                        "n8n + Telegram",
                      ].map((tag) => (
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

                  <div
                    className="mt-6 flex flex-wrap items-center gap-2.5 pt-4"
                    style={{ borderTop: "1px solid var(--border)" }}
                  >
                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://frontdesk-ai-woad.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition"
                      style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://github.com/dev-St0ic/frontdesk-ai"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--ink)",
                      }}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </motion.a>
                  </div>
                </div>

                {/* Minimalist Browser Window Frame */}
                <div
                  className="flex items-center justify-center p-5 sm:p-8 lg:col-span-6 lg:border-l lg:border-t-0"
                  style={{
                    backgroundColor: "var(--surface-subtle)",
                    borderColor: "var(--border)",
                  }}
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() =>
                      setLightbox({
                        src: "/screenshots/frontdesk-ai.jpg",
                        title: "FrontDesk AI — Live Booking & Voice Receptionist Dashboard",
                      })
                    }
                    className="group w-full overflow-hidden rounded-xl border text-left shadow-md transition-shadow hover:shadow-lg"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border-strong)",
                    }}
                  >
                    <div
                      className="flex items-center justify-between border-b px-3.5 py-2"
                      style={{
                        backgroundColor: "var(--surface-elevated)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: "var(--border-strong)" }}
                        />
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: "var(--border-strong)" }}
                        />
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: "var(--border-strong)" }}
                        />
                      </div>
                      <span
                        className="font-mono-tabular rounded border px-2.5 py-0.5 text-[10px]"
                        style={{
                          backgroundColor: "var(--surface)",
                          borderColor: "var(--border)",
                          color: "var(--ink-muted)",
                        }}
                      >
                        frontdesk-ai-woad.vercel.app
                      </span>
                      <Expand
                        className="h-3 w-3 opacity-50 transition group-hover:opacity-100"
                        style={{ color: "var(--ink-muted)" }}
                      />
                    </div>
                    <img
                      src="/screenshots/frontdesk-ai.jpg"
                      alt="FrontDesk AI dashboard"
                      className="h-auto w-full object-cover"
                    />
                  </motion.button>
                </div>
              </div>
            </motion.article>

            {/* Flagship 2: SnapLedger Mobile with Sleek Device Bezel */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="editorial-card overflow-hidden rounded-2xl border"
            >
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: "var(--emerald-bg)",
                          borderColor: "var(--emerald-border)",
                          color: "var(--emerald)",
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--emerald)" }}
                        />
                        Live Web + Android APK
                      </span>
                      <span
                        className="font-mono-tabular text-[11px]"
                        style={{ color: "var(--ink-faint)" }}
                      >
                        React Native · Fintech OCR
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold tracking-tight">SnapLedger Mobile</h3>
                    <p
                      className="mt-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      Cross-platform mobile receipt scanner &amp; expense approval app built with
                      React Native + Expo. Employees capture paper receipts or Grab/GCash
                      screenshots; n8n + Gemini Vision extracts 12% VAT, line items, and policy
                      flags (spend cap / alcohol) into PostgreSQL with one-tap manager approvals.
                    </p>

                    <ul
                      className="mt-5 space-y-2 text-xs leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      <li className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                        <span>
                          <strong>Zero Secrets in Mobile Bundle:</strong> All Gemini Vision OCR,
                          Postgres queries, and Gmail alerts run server-side inside n8n (05a/05b).
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                        <span>
                          <strong>Silent Runtime Discovery:</strong> Mobile APK &amp; Web
                          automatically discover the active automation endpoint from Neon config
                          with offline fallback.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                        <span>
                          <strong>Dual-Role Demo Mode:</strong> Toggle between Staff &amp; Manager
                          on one device to test scanning, policy flagging, and approval emails.
                        </span>
                      </li>
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {[
                        "React Native",
                        "Expo SDK 58",
                        "TypeScript",
                        "Gemini Vision OCR",
                        "n8n",
                        "PostgreSQL",
                        "Android APK",
                      ].map((tag) => (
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

                  <div
                    className="mt-6 flex flex-wrap items-center gap-2.5 pt-4"
                    style={{ borderTop: "1px solid var(--border)" }}
                  >
                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://snapledger-mobile.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition"
                      style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
                    >
                      <span>Open Web Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://expo.dev/accounts/st0icc/projects/snapledger-mobile/builds/9d56ffe9-b6c1-4745-b69f-c21d507fd939"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--ink)",
                      }}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Android APK</span>
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://github.com/dev-St0ic/snapledger-mobile"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--ink-secondary)",
                      }}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </motion.a>
                  </div>
                </div>

                {/* Animated Mobile Screen Switcher inside Matte Device Bezel */}
                <div
                  className="flex flex-col items-center justify-center gap-4 p-6 sm:p-8 lg:col-span-6 lg:border-l lg:border-t-0"
                  style={{
                    backgroundColor: "var(--surface-subtle)",
                    borderColor: "var(--border)",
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
                          className="relative rounded-full px-3.5 py-1 font-semibold transition"
                          style={{
                            color: active ? "var(--btn-ink)" : "var(--ink-muted)",
                          }}
                        >
                          {active ? (
                            <motion.span
                              layoutId="snapTabPill"
                              transition={{ type: "spring", stiffness: 380, damping: 30 }}
                              className="absolute inset-0 rounded-full"
                              style={{ backgroundColor: "var(--btn-bg)" }}
                            />
                          ) : null}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Titanium Phone Frame */}
                  <div
                    className="relative rounded-[2.1rem] border-[5px] p-2 shadow-xl"
                    style={{
                      backgroundColor: "#141413",
                      borderColor: theme === "light" ? "#2d2c2a" : "#3a3935",
                      width: 266,
                    }}
                  >
                    <div className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-white/15" />
                    <div className="relative min-h-[415px] overflow-hidden rounded-[1.5rem] bg-black">
                      <AnimatePresence mode="wait">
                        <motion.button
                          key={activeSnapScreen.key}
                          type="button"
                          initial={{ opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -14 }}
                          transition={{ duration: 0.22, ease: EASE_OUT }}
                          onClick={() =>
                            setLightbox({
                              src: activeSnapScreen.src,
                              title: `SnapLedger Mobile — ${activeSnapScreen.label}`,
                            })
                          }
                          className="block w-full"
                        >
                          <img
                            src={activeSnapScreen.src}
                            alt={`SnapLedger ${activeSnapScreen.label}`}
                            className="h-auto w-full object-contain"
                          />
                        </motion.button>
                      </AnimatePresence>
                    </div>
                    <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-white/20" />
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </section>

        {/* Section 02: Interactive System Architecture Flow Tracer (3 Systems + Animated Pipeline Track) */}
        <motion.section
          id="architecture"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="mt-24"
        >
          <div
            className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-4"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <p
                className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                02 / Interactive System Architecture
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Trace How Data Moves End-to-End
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex flex-wrap rounded-full border p-1 text-xs"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                {ARCHITECTURE_TRACES.map((trace) => {
                  const active = traceId === trace.id;
                  return (
                    <button
                      key={trace.id}
                      type="button"
                      onClick={() => handleSelectTrace(trace.id)}
                      className="relative rounded-full px-3 py-1 font-semibold transition"
                      style={{ color: active ? "var(--btn-ink)" : "var(--ink-muted)" }}
                    >
                      {active ? (
                        <motion.span
                          layoutId="archTracePill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: "var(--btn-bg)" }}
                        />
                      ) : null}
                      <span className="relative z-10">{trace.label}</span>
                    </button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={handleReplayTrace}
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-80"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border-strong)",
                  color: "var(--ink)",
                }}
              >
                <Play className="h-3 w-3" />
                <span>{isPlayingTrace ? "Tracing…" : "Trace Flow"}</span>
              </motion.button>
            </div>
          </div>

          <div className="editorial-card rounded-2xl border p-6 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p
                className="max-w-2xl text-xs leading-relaxed sm:text-sm"
                style={{ color: "var(--ink-secondary)" }}
              >
                {activeTrace.summary}
              </p>
              <span
                className="font-mono-tabular inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: "var(--emerald-bg)",
                  borderColor: "var(--emerald-border)",
                  color: "var(--emerald)",
                }}
              >
                <Activity className="h-3 w-3" />
                <span>{activeTrace.totalLatency}</span>
              </span>
            </div>

            {/* Animated Signal Rail */}
            <div className="relative mb-5 hidden px-8 md:block">
              <div
                className="h-[2px] w-full rounded-full"
                style={{ backgroundColor: "var(--border)" }}
              />
              <motion.div
                className="absolute left-8 top-0 h-[2px] rounded-full"
                style={{ backgroundColor: "var(--emerald)" }}
                animate={{ width: `calc((100% - 4rem) * ${traceProgressPct / 100})` }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              />
            </div>

            <div className="grid gap-3 md:grid-cols-4">
              {activeTrace.steps.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                const isCompleted = idx < activeStepIdx;
                return (
                  <motion.button
                    key={`${activeTrace.id}-${step.node}`}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setIsPlayingTrace(false);
                      setActiveStepIdx(idx);
                    }}
                    className="relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all"
                    style={{
                      backgroundColor: isActive ? "var(--surface-subtle)" : "var(--surface)",
                      borderColor: isActive ? "var(--accent)" : "var(--border)",
                      boxShadow: isActive ? "0 0 0 1px var(--accent-border), 0 8px 24px rgba(0,0,0,0.22)" : "none",
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${isActive ? "live-pulse" : ""}`}
                          style={{
                            backgroundColor:
                              isActive || isCompleted ? "var(--emerald)" : "var(--border-strong)",
                          }}
                        />
                        <span
                          className="font-mono-tabular text-[10px] font-semibold"
                          style={{ color: isActive ? "var(--ink)" : "var(--ink-faint)" }}
                        >
                          {step.latency}
                        </span>
                      </div>
                      <div className="mt-2.5 text-xs font-bold tracking-tight">{step.node}</div>
                      <div
                        className="font-mono-tabular mt-1 text-[10.5px]"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {step.tech}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Step Detail Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTrace.id}-${activeStepIdx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3.5"
                style={{
                  backgroundColor: "var(--surface-subtle)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex items-start gap-2.5">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--ink)" }} />
                  <div
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    <strong style={{ color: "var(--ink)" }}>
                      {activeTrace.steps[activeStepIdx]?.node}:{" "}
                    </strong>
                    {activeTrace.steps[activeStepIdx]?.detail}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Section 03: n8n AI Automation Systems — Zero-Orphan Asymmetric Bento Grid */}
        <section id="automations" className="mt-24">
          <div
            className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-4"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <p
                className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                03 / Self-Hosted n8n Engineering
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                7 Production Systems · 11 Workflows
              </h2>
            </div>

            <a
              href="https://github.com/dev-St0ic/n8n-ai-automations"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
              style={{ color: "var(--ink-secondary)" }}
            >
              <span>Inspect All JSON Blueprints on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Animated Sliding Underline Filter Tabs */}
          <div
            className="mb-6 flex flex-wrap gap-5 border-b text-xs font-semibold"
            style={{ borderColor: "var(--border)" }}
          >
            {(["All", "AI Agents & Voice", "Finance & Ops", "Sales & Growth"] as N8nFilter[]).map(
              (cat) => {
                const active = n8nFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setN8nFilter(cat)}
                    className="relative pb-2.5 transition"
                    style={{
                      color: active ? "var(--ink)" : "var(--ink-muted)",
                    }}
                  >
                    <span>{cat}</span>
                    {active ? (
                      <motion.span
                        layoutId="n8nFilterUnderline"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute bottom-[-1px] left-0 right-0 h-[2px]"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                    ) : null}
                  </button>
                );
              }
            )}
          </div>

          <motion.div layout className="grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredSystems.map((sys, index) => {
                const isFeaturedWide =
                  filteredSystems.length > 1 && filteredSystems.length % 2 === 1 && index === 0;

                if (isFeaturedWide) {
                  return (
                    <motion.article
                      key={sys.id}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="editorial-card overflow-hidden rounded-2xl border md:col-span-2"
                    >
                      <div className="grid gap-0 lg:grid-cols-12">
                        <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-6">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className="font-mono-tabular rounded-md border px-2 py-0.5 text-[11px] font-semibold"
                                style={{
                                  backgroundColor: "var(--surface-subtle)",
                                  borderColor: "var(--border)",
                                  color: "var(--ink-secondary)",
                                }}
                              >
                                Workflow {sys.code} · Featured
                              </span>
                              <span
                                className="text-[11px] font-medium"
                                style={{ color: "var(--ink-muted)" }}
                              >
                                {sys.category}
                              </span>
                            </div>

                            <h3 className="mt-3 text-xl font-bold tracking-tight">{sys.title}</h3>
                            <p
                              className="mt-2 text-xs leading-relaxed sm:text-[13px]"
                              style={{ color: "var(--ink-secondary)" }}
                            >
                              {sys.summary}
                            </p>

                            <ul
                              className="mt-4 space-y-1.5 text-xs"
                              style={{ color: "var(--ink-muted)" }}
                            >
                              {sys.reliability.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2">
                                  <span
                                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                                    style={{ backgroundColor: "var(--emerald)" }}
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div
                            className="mt-5 flex items-center justify-between gap-3 pt-4"
                            style={{ borderTop: "1px solid var(--border)" }}
                          >
                            <div className="flex flex-wrap gap-1.5">
                              {sys.stack.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="font-mono-tabular rounded border px-1.5 py-0.5 text-[10px]"
                                  style={{
                                    backgroundColor: "var(--surface-subtle)",
                                    borderColor: "var(--border)",
                                    color: "var(--ink-muted)",
                                  }}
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
                        </div>

                        {sys.screenshot ? (
                          <div
                            className="flex items-center justify-center p-5 sm:p-6 lg:col-span-6 lg:border-l"
                            style={{
                              backgroundColor: "var(--surface-subtle)",
                              borderColor: "var(--border)",
                            }}
                          >
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.015 }}
                              onClick={() => setLightbox({ src: sys.screenshot!, title: sys.title })}
                              className="group relative w-full overflow-hidden rounded-xl border shadow-sm"
                              style={{ borderColor: "var(--border-strong)" }}
                            >
                              <img
                                src={sys.screenshot}
                                alt={sys.title}
                                className="h-auto w-full object-cover"
                              />
                              <span
                                className="font-mono-tabular absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-semibold opacity-85 backdrop-blur-sm transition group-hover:opacity-100"
                                style={{
                                  backgroundColor: "rgba(19, 19, 18, 0.8)",
                                  borderColor: "rgba(255,255,255,0.16)",
                                  color: "#ffffff",
                                }}
                              >
                                <Expand className="h-2.5 w-2.5" />
                                <span>Inspect Workflow</span>
                              </span>
                            </motion.button>
                          </div>
                        ) : null}
                      </div>
                    </motion.article>
                  );
                }

                return (
                  <motion.article
                    key={sys.id}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.26, ease: EASE_OUT }}
                    whileHover={{ y: -3 }}
                    className="editorial-card flex flex-col justify-between rounded-2xl border p-6"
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
                        <span
                          className="text-[11px] font-medium"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {sys.category}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold tracking-tight">{sys.title}</h3>
                      <p
                        className="mt-2 text-xs leading-relaxed sm:text-[13px]"
                        style={{ color: "var(--ink-secondary)" }}
                      >
                        {sys.summary}
                      </p>

                      {sys.screenshot ? (
                        <button
                          type="button"
                          onClick={() => setLightbox({ src: sys.screenshot!, title: sys.title })}
                          className="group relative mt-4 block w-full overflow-hidden rounded-xl border transition"
                          style={{ borderColor: "var(--border)" }}
                        >
                          <img
                            src={sys.screenshot}
                            alt={sys.title}
                            className="h-36 w-full object-cover object-left transition duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                      ) : null}

                      <ul className="mt-4 space-y-1.5 text-xs" style={{ color: "var(--ink-muted)" }}>
                        {sys.reliability.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                              style={{ backgroundColor: "var(--emerald)" }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="mt-5 flex items-center justify-between gap-3 pt-4"
                      style={{ borderTop: "1px solid var(--border)" }}
                    >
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
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Section 04: Interactive Tech Stack — n8n Node Canvas + Inspector Drawer */}
        <motion.section
          id="stack"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="mt-24"
        >
          <div
            className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-4"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <p
                className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                04 / Interactive Tech Stack
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Click Any Tool to See Where I Shipped It
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap rounded-full border p-1 text-xs"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              {(["All", "AI & Automation", "Full-Stack & Mobile", "Data & Infra"] as StackFilter[]).map(
                (cat) => {
                  const active = stackFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setStackFilter(cat);
                        const firstMatch =
                          cat === "All"
                            ? TECH_STACK_EXPLORER[0]
                            : TECH_STACK_EXPLORER.find((i) => i.category === cat);
                        if (firstMatch) setSelectedTechId(firstMatch.id);
                      }}
                      className="relative rounded-full px-3 py-1 font-semibold transition"
                      style={{ color: active ? "var(--btn-ink)" : "var(--ink-muted)" }}
                    >
                      {active ? (
                        <motion.span
                          layoutId="stackFilterPill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: "var(--btn-bg)" }}
                        />
                      ) : null}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-12">
            {/* Compact n8n-Style Node Selector Grid (Never Stretches Vertically) */}
            <div
              className="editorial-grid-bg rounded-2xl border p-4 sm:p-5 lg:col-span-7"
              style={{
                backgroundColor: "var(--surface-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span
                  className="font-mono-tabular text-[10.5px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Production Nodes · {filteredStack.length} Tools
                </span>
                <span
                  className="font-mono-tabular text-[10.5px]"
                  style={{ color: "var(--ink-faint)" }}
                >
                  Select node to inspect
                </span>
              </div>

              <div className="grid grid-cols-1 items-start gap-2.5 sm:grid-cols-2">
                {filteredStack.map((item) => {
                  const isSelected = selectedTech.id === item.id;
                  const Icon = getStackCategoryIcon(item.category);
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setSelectedTechId(item.id)}
                      className="group relative flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all"
                      style={{
                        backgroundColor: isSelected ? "var(--surface-elevated)" : "var(--surface)",
                        borderColor: isSelected ? "var(--accent)" : "var(--border)",
                        boxShadow: isSelected
                          ? "0 0 0 1px var(--accent-border), var(--card-shadow)"
                          : "none",
                      }}
                    >
                      {/* n8n-style Left Input Port Dot */}
                      <span
                        className="absolute -left-[5px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border"
                        style={{
                          backgroundColor: isSelected ? "var(--accent)" : "var(--surface)",
                          borderColor: isSelected ? "var(--accent)" : "var(--border-strong)",
                        }}
                      />

                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors"
                          style={{
                            backgroundColor: isSelected ? "var(--accent-bg)" : "var(--surface-subtle)",
                            borderColor: isSelected ? "var(--accent-border)" : "var(--border)",
                            color: isSelected ? "var(--accent)" : "var(--ink-secondary)",
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[13px] font-bold tracking-tight">
                            {item.name}
                          </div>
                          <div
                            className="mt-0.5 truncate text-[11px]"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            {item.role}
                          </div>
                        </div>
                      </div>

                      <span
                        className="font-mono-tabular shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-semibold"
                        style={{
                          backgroundColor: isSelected ? "var(--accent-bg)" : "var(--surface-subtle)",
                          borderColor: isSelected ? "var(--accent-border)" : "var(--border)",
                          color: isSelected ? "var(--accent)" : "var(--ink-faint)",
                        }}
                      >
                        {item.shippedIn.length}×
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* n8n-Style Sticky Node Inspector Panel */}
            <div className="lg:sticky lg:top-20 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTech.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="editorial-card overflow-hidden rounded-2xl border"
                  style={{ borderColor: "var(--border-strong)" }}
                >
                  <div
                    className="flex items-center justify-between border-b px-5 py-3"
                    style={{
                      backgroundColor: "var(--surface-elevated)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <span
                      className="font-mono-tabular text-[10.5px] font-semibold uppercase tracking-wider"
                      style={{ color: "var(--accent)" }}
                    >
                      Node Inspector · {selectedTech.category}
                    </span>
                    <span
                      className="font-mono-tabular inline-flex items-center gap-1.5 text-[10.5px] font-semibold"
                      style={{ color: "var(--emerald)" }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: "var(--emerald)" }}
                      />
                      Verified
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-bold tracking-tight">{selectedTech.name}</h3>
                    <p
                      className="mt-1 text-xs font-medium"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {selectedTech.role}
                    </p>

                    <p
                      className="mt-4 text-sm leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {selectedTech.proof}
                    </p>

                    <div
                      className="mt-5 pt-4"
                      style={{ borderTop: "1px solid var(--border)" }}
                    >
                      <div
                        className="font-mono-tabular text-[10px] font-semibold uppercase tracking-widest"
                        style={{ color: "var(--ink-faint)" }}
                      >
                        Shipped In Production
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {selectedTech.shippedIn.map((proj) => (
                          <span
                            key={proj}
                            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold"
                            style={{
                              backgroundColor: "var(--emerald-bg)",
                              borderColor: "var(--emerald-border)",
                              color: "var(--emerald)",
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: "var(--emerald)" }}
                            />
                            {proj}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        {/* Section 05: Production Experience (NDA) & Engineering Archive */}
        <motion.section
          id="experience"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="mt-24"
        >
          <div className="mb-8 border-b pb-4" style={{ borderColor: "var(--border)" }}>
            <p
              className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              05 / Production Experience &amp; Archive
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Software Engineering Background
            </h2>
          </div>

          {/* NDA Work Experience Card */}
          <div className="editorial-card rounded-2xl border p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: "var(--ink-muted)" }}
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Production Work Experience · Source &amp; UI Confidential (NDA)</span>
                </div>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight">
                  Software Developer (Backend &amp; DB Lead) — Enterprise HRIS, ESS &amp; CRM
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
                PHP · Laravel · MySQL · RBAC
              </span>
            </div>

            <ul
              className="mt-5 grid gap-3 text-sm leading-relaxed sm:grid-cols-2"
              style={{ color: "var(--ink-secondary)" }}
            >
              <li className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--ink)" }}
                />
                <span>
                  Led backend &amp; database development for an internal{" "}
                  <strong>HRIS &amp; mobile-first Employee Self-Service (ESS)</strong> platform
                  featuring biometric attendance imports, automated DTR computation (OT, night diff,
                  PH holidays), and auditable leave ledgers.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--ink)" }}
                />
                <span>
                  Engineered multi-tier approval chains, strict role-based ACLs &amp; single-tenant
                  ESS isolation, asset custody registers with SQL views/triggers, and internal{" "}
                  <strong>CRM &amp; sales pipeline</strong> modules.
                </span>
              </li>
            </ul>
          </div>

          {/* Open-Source Engineering Archive */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {ENGINEERING_ARCHIVE.map((repo) => (
              <motion.a
                key={repo.title}
                whileHover={{ y: -3 }}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="editorial-card group flex flex-col justify-between rounded-2xl border p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tabular text-[11px]"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {repo.tag}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: "var(--ink-faint)" }}
                    />
                  </div>
                  <h4 className="mt-2.5 text-base font-bold tracking-tight">{repo.title}</h4>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {repo.description}
                  </p>
                </div>
                <span
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: "var(--ink-muted)" }}
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                </span>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* Contact CTA */}
        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="editorial-card mt-24 rounded-2xl border p-8 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p
                className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                06 / Let&apos;s Build
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
                Hiring an AI Automation or Full-Stack Engineer?
              </h2>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                Available for remote full-time roles with startups and agencies, as well as scoped
                n8n + AI workflow builds. Reach out directly and I&apos;ll reply within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition"
                style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition"
                style={{ borderColor: "var(--border-strong)", color: "var(--ink)" }}
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="/Jerald-Reyes-Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition hover:opacity-80"
                style={{ borderColor: "var(--border-strong)", color: "var(--ink)" }}
              >
                <Download className="h-4 w-4" />
                <span>Resume PDF</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition"
                style={{ borderColor: "var(--border-strong)", color: "var(--ink)" }}
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </motion.a>
            </div>
          </div>
        </motion.section>

        <footer
          className="mt-12 flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{ color: "var(--ink-faint)" }}
        >
          <span>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.handle})
          </span>
          <span className="font-mono-tabular">
            Next.js 15 · Framer Motion · Press ⌘K to Navigate
          </span>
        </footer>
      </main>

      {/* Command Palette (Cmd+K / Ctrl+K) */}
      <AnimatePresence>
        {cmdOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
            onClick={() => setCmdOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-strong)",
              }}
            >
              <div
                className="flex items-center gap-2.5 border-b px-4 py-3"
                style={{ borderColor: "var(--border)" }}
              >
                <Search className="h-4 w-4 shrink-0" style={{ color: "var(--ink-muted)" }} />
                <input
                  type="text"
                  autoFocus
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Jump to demo, section, resume, or action..."
                  className="w-full bg-transparent text-sm outline-none"
                  style={{ color: "var(--ink)" }}
                />
                <button
                  type="button"
                  onClick={() => setCmdOpen(false)}
                  className="font-mono-tabular rounded border px-1.5 py-0.5 text-[10px]"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--ink-muted)",
                  }}
                >
                  ESC
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filteredCommands.length === 0 ? (
                  <div
                    className="py-8 text-center text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    No matching commands.
                  </div>
                ) : (
                  (["Live Demos", "Navigate", "Actions"] as const).map((group) => {
                    const groupItems = filteredCommands.filter((c) => c.group === group);
                    if (groupItems.length === 0) return null;
                    return (
                      <div key={group} className="mb-2 last:mb-0">
                        <div
                          className="font-mono-tabular px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest"
                          style={{ color: "var(--ink-faint)" }}
                        >
                          {group}
                        </div>
                        {groupItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setCmdOpen(false);
                              item.run();
                            }}
                            className="group flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
                            style={{ color: "var(--ink)" }}
                          >
                            <span className="flex items-center gap-2">
                              <ArrowRight
                                className="h-3 w-3 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                                style={{ color: "var(--ink)" }}
                              />
                              <span>{item.label}</span>
                            </span>
                            <span
                              className="font-mono-tabular text-[10px]"
                              style={{ color: "var(--ink-faint)" }}
                            >
                              {item.hint}
                            </span>
                          </button>
                        ))}
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Animated Copy Toast */}
      <AnimatePresence>
        {copied ? (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold shadow-lg"
            style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
          >
            <Check className="h-3.5 w-3.5" style={{ color: "var(--emerald)" }} />
            <span>Copied {PROFILE.email}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {lightbox ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border p-3"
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
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
