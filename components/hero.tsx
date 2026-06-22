"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";

type LineType = "cmd" | "ok" | "crit" | "warn" | "cost" | "info" | "dim" | "result" | "blank";

interface TermLine {
  type: LineType;
  text: string;
  delay: number;
}

const TERMINAL_LINES: TermLine[] = [
  { type: "cmd",    text: "$ sentinel connect --cluster prod-eks-us-east-1", delay: 300 },
  { type: "ok",     text: "  ✓ Connected · 47 nodes · 3 namespaces · EKS us-east-1", delay: 500 },
  { type: "blank",  text: "", delay: 700 },
  { type: "cmd",    text: "$ sentinel scan --target=cluster,iam,s3 --depth=full", delay: 1000 },
  { type: "dim",    text: "  Analyzing 47 workloads...", delay: 1200 },
  { type: "crit",   text: "  [CRITICAL] CVE-2024-38428  nginx:1.24.0 → patch available", delay: 1600 },
  { type: "warn",   text: "  [WARNING ] IAM role: 247 excess permissions detected", delay: 1900 },
  { type: "cost",   text: "  [COST    ] 3 idle node pools identified → $1,840/mo waste", delay: 2200 },
  { type: "info",   text: "  [INFO    ] S3 public-read ACL: 2 buckets", delay: 2500 },
  { type: "blank",  text: "", delay: 2700 },
  { type: "cmd",    text: "$ sentinel remediate --apply --confirm", delay: 3000 },
  { type: "ok",     text: "  ✓ nginx patched → 1.26.1  (12s)", delay: 3300 },
  { type: "ok",     text: "  ✓ IAM policy restricted  (4s)", delay: 3500 },
  { type: "ok",     text: "  ✓ S3 ACL corrected  (2s)", delay: 3700 },
  { type: "ok",     text: "  ✓ Autoscaling configured  (8s)", delay: 3900 },
  { type: "blank",  text: "", delay: 4100 },
  { type: "result", text: "  Security score: 94/100  ↑ +12 this month", delay: 4400 },
  { type: "result", text: "  Monthly savings identified: $1,840", delay: 4600 },
];

const typeColors: Record<LineType, string> = {
  cmd:    "#E8EDF5",
  ok:     "#00FF9D",
  crit:   "#FF4444",
  warn:   "#FFB830",
  cost:   "#FF9500",
  info:   "#6B9ED4",
  dim:    "#4A5E7A",
  result: "#00D4FF",
  blank:  "transparent",
};

const stats = [
  { value: "400+", label: "CVEs detected per quarter" },
  { value: "$2.3M", label: "cloud waste identified" },
  { value: "99.97%", label: "uptime maintained" },
];

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);
  const termRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visibleLines >= TERMINAL_LINES.length) return;
    const line = TERMINAL_LINES[visibleLines];
    const timer = setTimeout(() => {
      setVisibleLines((n) => n + 1);
    }, visibleLines === 0 ? line.delay : TERMINAL_LINES[visibleLines].delay - TERMINAL_LINES[visibleLines - 1].delay);
    return () => clearTimeout(timer);
  }, [visibleLines]);

  useEffect(() => {
    if (termRef.current) {
      termRef.current.scrollTop = termRef.current.scrollHeight;
    }
  }, [visibleLines]);

  return (
    <section
      className="relative min-h-screen flex items-center hero-grid overflow-hidden"
      style={{ background: "var(--cs-ground)" }}
    >
      {/* Gradient orbs */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 25% 55%, rgba(0,212,255,0.07) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 75% 30%, rgba(0,255,157,0.05) 0%, transparent 55%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center w-full">

        {/* Left — copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="eyebrow">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "var(--cs-green)" }}
              />
              Cloud Security · AI SRE Automation
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold leading-[1.05] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.4rem, 5vw, 3.75rem)", color: "var(--cs-text)" }}
          >
            <span className="text-gradient-cyan">AI-Powered</span>
            <br />
            Cloud Security &amp;
            <br />
            SRE Automation
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base lg:text-lg leading-relaxed mb-10 max-w-xl"
            style={{ color: "var(--cs-muted)" }}
          >
            Cloud Sentinel Technologies helps businesses detect vulnerabilities,
            monitor logs, optimize Kubernetes costs, and automate incident
            remediation across modern cloud environments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-3 mb-14"
          >
            <a
              href="#contact"
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #00D4FF 0%, #0099BB 100%)",
                color: "#080D1A",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = "0 0 28px rgba(0,212,255,0.4)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <CalendarDays size={16} />
              Schedule a Security Review
            </a>
            <a
              href="#services"
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                border: "1px solid rgba(0,212,255,0.2)",
                color: "var(--cs-text)",
                background: "rgba(0,212,255,0.05)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)";
                e.currentTarget.style.background = "rgba(0,212,255,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.2)";
                e.currentTarget.style.background = "rgba(0,212,255,0.05)";
              }}
            >
              View Services
              <ArrowRight size={15} />
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap gap-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div
                  className="font-display font-bold text-2xl leading-none mb-1"
                  style={{ color: "var(--cs-accent)" }}
                >
                  {s.value}
                </div>
                <div className="text-xs" style={{ color: "var(--cs-muted)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — terminal */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="float-slow hidden lg:block"
        >
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "rgba(13,21,38,0.85)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(0,212,255,0.14)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 60px rgba(0,212,255,0.06)",
            }}
          >
            {/* Terminal title bar */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: "1px solid rgba(0,212,255,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              </div>
              <span
                className="font-mono text-xs"
                style={{ color: "var(--cs-muted)" }}
              >
                sentinel — prod-eks-us-east-1
              </span>
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: "var(--cs-green)",
                  boxShadow: "0 0 6px var(--cs-green)",
                }}
              />
            </div>

            {/* Terminal body */}
            <div
              ref={termRef}
              className="p-5 font-mono text-[0.78rem] leading-[1.7] overflow-y-auto"
              style={{ height: "400px", scrollbarWidth: "none" }}
            >
              {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
                <div
                  key={i}
                  style={{ color: typeColors[line.type] }}
                >
                  {line.text || " "}
                </div>
              ))}
              {visibleLines < TERMINAL_LINES.length && (
                <span
                  className="cursor-blink inline-block w-2 h-4 align-middle"
                  style={{ background: "var(--cs-accent)" }}
                />
              )}
              {visibleLines >= TERMINAL_LINES.length && (
                <span
                  className="cursor-blink inline-block w-2 h-4 align-middle"
                  style={{ background: "var(--cs-green)" }}
                />
              )}
            </div>
          </div>

          {/* Subtle label below terminal */}
          <p
            className="text-center text-xs mt-3"
            style={{ color: "var(--cs-muted)" }}
          >
            Live demo · sentinel CLI
          </p>
        </motion.div>
      </div>
    </section>
  );
}
