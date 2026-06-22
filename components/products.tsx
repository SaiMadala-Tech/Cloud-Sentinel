"use client";

import { motion } from "framer-motion";
import { ExternalLink, Check } from "lucide-react";

interface Product {
  badge: string;
  name: string;
  slug: string;
  tagline: string;
  desc: string;
  features: string[];
  termLines: { color: string; text: string }[];
  accentColor: string;
}

const products: Product[] = [
  {
    badge: "Open Source",
    name: "k8s-ai-cost-optimizer",
    slug: "k8s-ai-cost-optimizer",
    tagline: "Kubernetes cost intelligence engine",
    desc: "Analyzes workload resource requests, limits, and utilization patterns across your cluster to surface rightsizing recommendations and eliminate cloud waste.",
    features: [
      "Resource utilization analysis across all namespaces",
      "Rightsizing recommendations with confidence scoring",
      "Idle node pool and PVC detection",
      "Cost projection and savings tracking",
      "Cloud cost visibility across EKS and AKS",
    ],
    termLines: [
      { color: "#E8EDF5", text: "$ k8s-cost-optimizer analyze --namespace=prod" },
      { color: "#4A5E7A", text: "  Scanning 47 workloads..." },
      { color: "#FFB830", text: "  api-server    2.0 CPU req → 0.4 actual  (-80%)" },
      { color: "#FFB830", text: "  worker-pool   8Gi mem req → 1.2Gi actual" },
      { color: "#FF9500", text: "  idle-nodes    3 nodes unscheduled → $1,240/mo" },
      { color: "#00FF9D", text: "  Savings identified: $3,180/month" },
    ],
    accentColor: "#FFB830",
  },
  {
    badge: "Open Source",
    name: "ai-sre-auto-remediator",
    slug: "ai-sre-auto-remediator",
    tagline: "AI-driven incident remediation assistant",
    desc: "Ingests alerts, logs, and system signals to analyze incidents, identify root cause, and execute remediation workflows — from PagerDuty to kubectl in one loop.",
    features: [
      "Multi-source incident signal correlation",
      "Root cause analysis with confidence scoring",
      "Runbook automation and playbook execution",
      "Alert enrichment and deduplication",
      "Slack and PagerDuty integration",
    ],
    termLines: [
      { color: "#E8EDF5", text: "$ ai-remediator watch --severity=critical" },
      { color: "#FF4444", text: "  [INCIDENT] payment-svc CrashLoopBackOff" },
      { color: "#4A5E7A", text: "  Analyzing logs + metrics + events..." },
      { color: "#6B9ED4", text: "  Root cause: OOMKilled — limit 256Mi too low" },
      { color: "#4A5E7A", text: "  Applying fix: memory limit → 512Mi" },
      { color: "#00FF9D", text: "  ✓ Pod recovered in 14s. Incident closed." },
    ],
    accentColor: "#00D4FF",
  },
  {
    badge: "Open Source",
    name: "ai-k8s-sre-operator",
    slug: "ai-k8s-sre-operator",
    tagline: "Kubernetes-native AI reliability operator",
    desc: "A Kubernetes operator that watches cluster signals and runs AI-powered reliability operations natively inside your cluster — no external dependencies required.",
    features: [
      "Native Kubernetes operator pattern (CRDs)",
      "Cluster health signal monitoring",
      "AI-based remediation recommendations",
      "Automated reliability actions via controller loop",
      "SRE workflow and escalation integration",
    ],
    termLines: [
      { color: "#E8EDF5", text: "$ kubectl get sre-operator -n sentinel" },
      { color: "#00FF9D", text: "  NAME           READY   WATCHING   UPTIME" },
      { color: "#E8EDF5", text: "  sre-operator   True    47 pods    12d" },
      { color: "#6B9ED4", text: "  [WATCH ] Anomaly: HPA not scaling db-pool" },
      { color: "#4A5E7A", text: "  Analyzing HPA config vs metric server..." },
      { color: "#00FF9D", text: "  ✓ HPA target corrected. Scaling resumed." },
    ],
    accentColor: "#00FF9D",
  },
];

export default function Products() {
  return (
    <section
      id="solutions"
      className="section-pad"
      style={{ background: "var(--cs-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-14">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-4 inline-block"
          >
            Open Source Tools
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-bold leading-tight mb-4"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--cs-text)" }}
          >
            Purpose-built tools, not duct tape
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-sm max-w-2xl"
            style={{ color: "var(--cs-muted)" }}
          >
            Each tool was built to solve a specific, real problem. They are
            open source, production-tested, and form the backbone of our managed
            service.
          </motion.p>
        </div>

        <div className="flex flex-col gap-8">
          {products.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Left — product info */}
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{
                        background: `${p.accentColor}15`,
                        color: p.accentColor,
                        border: `1px solid ${p.accentColor}30`,
                      }}
                    >
                      {p.badge}
                    </span>
                  </div>

                  <h3
                    className="font-mono font-semibold text-lg mb-1 leading-snug"
                    style={{ color: "var(--cs-text)" }}
                  >
                    {p.name}
                  </h3>
                  <p
                    className="text-xs font-medium mb-4"
                    style={{ color: p.accentColor }}
                  >
                    {p.tagline}
                  </p>
                  <p
                    className="text-sm leading-relaxed mb-7"
                    style={{ color: "var(--cs-muted)" }}
                  >
                    {p.desc}
                  </p>

                  <ul className="space-y-2 mb-8">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check
                          size={14}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: p.accentColor }}
                        />
                        <span style={{ color: "var(--cs-muted)" }}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://github.com/cloud-sentinel-tech/${p.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200"
                    style={{ color: p.accentColor }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.opacity = "0.75")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    <ExternalLink size={16} />
                    View on GitHub →
                  </a>
                </div>

                {/* Right — terminal mockup */}
                <div
                  className="p-6 lg:p-8 flex items-center"
                  style={{
                    borderLeft: "1px solid rgba(0,212,255,0.06)",
                    background: "rgba(8,13,26,0.5)",
                  }}
                >
                  <div
                    className="w-full rounded-xl overflow-hidden"
                    style={{
                      background: "rgba(8,13,26,0.8)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <div
                      className="flex items-center gap-1.5 px-4 py-2.5"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                    </div>
                    <div className="p-5 font-mono text-[0.75rem] leading-[1.8] space-y-0">
                      {p.termLines.map((line, li) => (
                        <div key={li} style={{ color: line.color }}>
                          {line.text}
                        </div>
                      ))}
                      <span
                        className="cursor-blink inline-block w-1.5 h-3.5 align-middle mt-1"
                        style={{ background: p.accentColor }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
