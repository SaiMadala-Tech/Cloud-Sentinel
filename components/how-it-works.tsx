"use client";

import { motion } from "framer-motion";
import { PlugZap, ScanSearch, ShieldAlert, FileBarChart2 } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: PlugZap,
    title: "Connect",
    desc: "Integrate with your AWS, Azure, or Kubernetes environment via read-only API access or our lightweight agent. No infrastructure changes required.",
    color: "var(--cs-accent)",
  },
  {
    num: "02",
    icon: ScanSearch,
    title: "Scan",
    desc: "We continuously scan workloads, IAM policies, network configs, container images, and logs across your entire cloud footprint.",
    color: "var(--cs-green)",
  },
  {
    num: "03",
    icon: ShieldAlert,
    title: "Detect",
    desc: "Vulnerabilities, cost waste, misconfigurations, and incidents are surfaced, prioritized, and enriched with context — not just raw alerts.",
    color: "var(--cs-amber)",
  },
  {
    num: "04",
    icon: FileBarChart2,
    title: "Remediate & Report",
    desc: "AI-generated fix recommendations, automated remediation actions, and a monthly report with trend data, savings realized, and next steps.",
    color: "#B47FFF",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-pad"
      style={{ background: "var(--cs-ground)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-4 inline-block"
          >
            How It Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-bold leading-tight"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--cs-text)" }}
          >
            Operational in days, not months
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
          {/* Connecting line — desktop only */}
          <div
            className="absolute hidden lg:block top-10 left-[12.5%] right-[12.5%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(0,212,255,0.2) 20%, rgba(0,212,255,0.2) 80%, transparent)",
            }}
            aria-hidden="true"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Step circle */}
              <div
                className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
                style={{
                  background: "var(--cs-surface)",
                  border: `1px solid ${step.color}30`,
                  boxShadow: `0 0 30px ${step.color}10`,
                }}
              >
                <step.icon size={26} style={{ color: step.color }} />
                {/* Step number */}
                <span
                  className="absolute -top-2 -right-2 font-mono text-[0.65rem] font-bold px-1.5 py-0.5 rounded-md"
                  style={{
                    background: `${step.color}20`,
                    color: step.color,
                    border: `1px solid ${step.color}30`,
                  }}
                >
                  {step.num}
                </span>
              </div>

              <h3
                className="font-display font-semibold text-base mb-3"
                style={{ color: "var(--cs-text)" }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed max-w-52" style={{ color: "var(--cs-muted)" }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
