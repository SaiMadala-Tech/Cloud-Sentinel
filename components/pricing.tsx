"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";

const includes = [
  "Continuous vulnerability scanning (CVE + config drift)",
  "Security log monitoring and alert review",
  "Cloud security posture assessment — AWS & Azure",
  "Kubernetes workload and cost review",
  "AI-powered SRE remediation recommendations",
  "Monthly security & reliability report",
  "Executive summary for engineering leadership",
  "On-demand advisory and Q&A support",
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="section-pad"
      style={{ background: "var(--cs-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-4 inline-block"
          >
            Managed Service
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-bold leading-tight mb-4"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--cs-text)" }}
          >
            Managed Cloud Security &amp; SRE Monitoring
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-sm max-w-xl mx-auto"
            style={{ color: "var(--cs-muted)" }}
          >
            A dedicated security and reliability program — not a tool subscription.
            We operate as an extension of your team.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          <div
            className="rounded-3xl overflow-hidden"
            style={{
              background: "rgba(13,21,38,0.7)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(0,212,255,0.15)",
              boxShadow: "0 40px 100px rgba(0,0,0,0.4), 0 0 80px rgba(0,212,255,0.04)",
            }}
          >
            {/* Header */}
            <div
              className="px-8 lg:px-12 py-8"
              style={{
                borderBottom: "1px solid rgba(0,212,255,0.08)",
                background: "linear-gradient(135deg, rgba(0,212,255,0.05) 0%, rgba(0,255,157,0.03) 100%)",
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p
                    className="text-xs font-medium uppercase tracking-widest mb-2"
                    style={{ color: "var(--cs-accent)" }}
                  >
                    Monthly Retainer
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-display font-bold"
                      style={{ fontSize: "3.25rem", color: "var(--cs-text)", lineHeight: 1 }}
                    >
                      $2,000
                    </span>
                    <span className="text-sm" style={{ color: "var(--cs-muted)" }}>
                      / month
                    </span>
                  </div>
                </div>
                <div
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
                  style={{
                    background: "rgba(0,255,157,0.08)",
                    border: "1px solid rgba(0,255,157,0.2)",
                    color: "var(--cs-green)",
                  }}
                >
                  <ShieldCheck size={16} />
                  Enterprise-grade program
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="px-8 lg:px-12 py-8">
              <p
                className="text-sm mb-7"
                style={{ color: "var(--cs-muted)" }}
              >
                Every engagement is a managed security and reliability program —
                not automated scans sent to an inbox. A senior engineer reviews
                your environment monthly and is available for advisory questions.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-10">
                {includes.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: "rgba(0,212,255,0.12)",
                        border: "1px solid rgba(0,212,255,0.25)",
                      }}
                    >
                      <Check size={11} style={{ color: "var(--cs-accent)" }} />
                    </div>
                    <span className="text-sm" style={{ color: "var(--cs-text)" }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF 0%, #0099BB 100%)",
                    color: "#080D1A",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow = "0 0 28px rgba(0,212,255,0.4)")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                >
                  Request a Cloud Security Review
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    border: "1px solid rgba(0,212,255,0.2)",
                    color: "var(--cs-text)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(0,212,255,0.2)")
                  }
                >
                  Discuss requirements
                </a>
              </div>
            </div>
          </div>

          <p
            className="text-center text-xs mt-5"
            style={{ color: "var(--cs-muted)" }}
          >
            Custom scoping available for larger environments or additional cloud accounts.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
