"use client";

import { motion } from "framer-motion";

const markers = [
  { value: "6+", label: "Years in cloud & SRE operations" },
  { value: "50+", label: "Production environments managed" },
  { value: "3", label: "Open source tools in production" },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-pad"
      style={{ background: "var(--cs-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="eyebrow mb-5 inline-block"
            >
              About
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display font-bold leading-tight mb-6"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--cs-text)" }}
            >
              Built by engineers
              <br />
              who&apos;ve been on-call
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="space-y-4"
            >
              <p className="text-sm leading-relaxed" style={{ color: "var(--cs-muted)" }}>
                Cloud Sentinel Technologies was built by cloud and DevOps engineers
                with hands-on experience managing production cloud platforms,
                Kubernetes environments, security monitoring, infrastructure
                automation, and reliability operations.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--cs-muted)" }}>
                We&apos;ve been the ones woken up at 2 AM by a Kubernetes OOM event,
                chased IAM policy drift through audit logs, and rebuilt security
                postures from scratch after incidents. We combine that practical
                SRE experience with AI-driven automation to help businesses
                improve security, reliability, and cost efficiency without
                building a large internal team.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--cs-muted)" }}>
                Our work is measurable: vulnerabilities detected, incidents
                resolved, cloud spend reduced. We show our work every month.
              </p>
            </motion.div>
          </div>

          {/* Right — stats */}
          <div className="flex flex-col gap-4">
            {markers.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl px-8 py-7 flex items-center gap-6"
              >
                <div
                  className="font-display font-bold flex-shrink-0"
                  style={{ fontSize: "2.5rem", color: "var(--cs-accent)", lineHeight: 1 }}
                >
                  {m.value}
                </div>
                <div
                  className="text-sm leading-snug"
                  style={{ color: "var(--cs-muted)" }}
                >
                  {m.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
