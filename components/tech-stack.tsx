"use client";

import { motion } from "framer-motion";

const stackGroups = [
  {
    label: "Cloud Platforms",
    items: ["AWS", "Azure", "GCP"],
  },
  {
    label: "Containers & Orchestration",
    items: ["Kubernetes", "EKS", "AKS", "Docker", "Helm"],
  },
  {
    label: "Infrastructure",
    items: ["Terraform", "Linux", "GitHub Actions", "Ansible"],
  },
  {
    label: "Observability",
    items: ["Prometheus", "Grafana", "CloudWatch", "Datadog", "Loki"],
  },
  {
    label: "Security",
    items: ["SIEM", "OpenSCAP", "Trivy", "Falco", "OPA"],
  },
  {
    label: "AI & Automation",
    items: ["OpenAI", "LangChain", "Python", "Go", "SRE Automation"],
  },
];

export default function TechStack() {
  return (
    <section
      className="section-pad"
      style={{ background: "var(--cs-ground)" }}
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
            Tech Stack
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-bold leading-tight"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--cs-text)" }}
          >
            We operate where your team operates
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stackGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: gi * 0.07 }}
              className="glass-card rounded-2xl p-6"
            >
              <p
                className="text-xs font-medium uppercase tracking-widest mb-4"
                style={{ color: "var(--cs-muted)" }}
              >
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 rounded-lg font-mono transition-all duration-200 cursor-default"
                    style={{
                      background: "rgba(0,212,255,0.06)",
                      border: "1px solid rgba(0,212,255,0.12)",
                      color: "var(--cs-text)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background =
                        "rgba(0,212,255,0.12)";
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "rgba(0,212,255,0.3)";
                      (e.currentTarget as HTMLElement).style.color =
                        "var(--cs-accent)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background =
                        "rgba(0,212,255,0.06)";
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "rgba(0,212,255,0.12)";
                      (e.currentTarget as HTMLElement).style.color =
                        "var(--cs-text)";
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
