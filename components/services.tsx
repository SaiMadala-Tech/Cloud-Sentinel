"use client";

import { motion } from "framer-motion";
import {
  ShieldAlert,
  FileSearch,
  ActivitySquare,
  TrendingDown,
  Bot,
  BarChart3,
} from "lucide-react";

const services = [
  {
    icon: ShieldAlert,
    title: "Cloud Vulnerability Scanning",
    desc: "Automated CVE detection across containers, base images, OS packages, cloud configs, and network exposures. Prioritized by severity and exploitability.",
    color: "var(--cs-accent)",
  },
  {
    icon: ActivitySquare,
    title: "Managed Log Monitoring",
    desc: "24/7 ingestion, parsing, and triage of CloudWatch, Kubernetes, application, and security logs. Alerts that mean something.",
    color: "var(--cs-green)",
  },
  {
    icon: TrendingDown,
    title: "Kubernetes Cost Optimization",
    desc: "Workload rightsizing, idle node detection, autoscaling configuration, and persistent volume audits. Reduce your cloud bill without touching uptime.",
    color: "var(--cs-amber)",
  },
  {
    icon: Bot,
    title: "AI SRE Auto-Remediation",
    desc: "When incidents fire, our AI SRE operator analyzes signals, identifies root cause, and executes remediation playbooks — often before your team gets paged.",
    color: "#B47FFF",
  },
  {
    icon: FileSearch,
    title: "Cloud Security Posture Review",
    desc: "Full-spectrum review of IAM policies, network security groups, storage ACLs, and compliance posture across AWS, Azure, and Kubernetes clusters.",
    color: "#FF6B9D",
  },
  {
    icon: BarChart3,
    title: "Monthly Reporting & Advisory",
    desc: "A board-ready security and reliability report every month: risk trends, cost savings realized, incidents handled, and actionable recommendations.",
    color: "#44D4FF",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-pad" style={{ background: "var(--cs-ground)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-14">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-4 inline-block"
          >
            Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-bold leading-tight mb-4"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--cs-text)" }}
          >
            Everything your cloud security
            <br className="hidden md:block" /> program needs, delivered
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-sm max-w-2xl"
            style={{ color: "var(--cs-muted)" }}
          >
            From vulnerability detection to autonomous remediation — Cloud Sentinel
            covers the full lifecycle across your AWS, Azure, and Kubernetes
            environments.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <motion.article
              key={svc.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass-card glass-card-hover rounded-2xl p-6 group"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `${svc.color}12`,
                  border: `1px solid ${svc.color}28`,
                }}
              >
                <svc.icon size={22} style={{ color: svc.color }} />
              </div>
              <h3
                className="font-display font-semibold text-base mb-3"
                style={{ color: "var(--cs-text)" }}
              >
                {svc.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--cs-muted)" }}>
                {svc.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
