"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Eye, TrendingDown, Zap } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Detect vulnerabilities before attackers do",
    desc: "Continuous CVE scanning and security posture review across containers, cloud configs, and IAM policies.",
    color: "var(--cs-accent)",
  },
  {
    icon: Eye,
    title: "Monitor logs and security events continuously",
    desc: "Real-time log ingestion, anomaly detection, and alert triage — no event goes unreviewed.",
    color: "var(--cs-green)",
  },
  {
    icon: TrendingDown,
    title: "Reduce Kubernetes and cloud waste",
    desc: "AI-driven analysis of workload utilization, idle resources, and rightsizing opportunities.",
    color: "var(--cs-amber)",
  },
  {
    icon: Zap,
    title: "Automate SRE remediation with AI",
    desc: "From incident detection to root cause to resolution — AI operators that act, not just alert.",
    color: "#B47FFF",
  },
];

export default function Trust() {
  return (
    <section className="section-pad" style={{ background: "var(--cs-surface)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display font-semibold text-2xl lg:text-3xl mb-3"
            style={{ color: "var(--cs-text)" }}
          >
            Why engineering teams trust Cloud Sentinel
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm max-w-xl mx-auto"
            style={{ color: "var(--cs-muted)" }}
          >
            We operate across AWS, Azure, Kubernetes, and hybrid environments —
            handling the security and reliability work that pulls your team away
            from building.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: `${item.color}15`,
                  border: `1px solid ${item.color}30`,
                }}
              >
                <item.icon size={20} style={{ color: item.color }} />
              </div>
              <h3
                className="font-display font-semibold text-sm leading-snug mb-2"
                style={{ color: "var(--cs-text)" }}
              >
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--cs-muted)" }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
