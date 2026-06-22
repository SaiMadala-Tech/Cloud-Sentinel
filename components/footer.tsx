"use client";

import { Shield } from "lucide-react";

const serviceLinks = [
  "Cloud Vulnerability Scanning",
  "Managed Log Monitoring",
  "Kubernetes Cost Optimization",
  "AI SRE Auto-Remediation",
  "Cloud Security Posture Review",
  "Monthly Reporting",
];

const solutionLinks = [
  { label: "k8s-ai-cost-optimizer", href: "#solutions" },
  { label: "ai-sre-auto-remediator", href: "#solutions" },
  { label: "ai-k8s-sre-operator", href: "#solutions" },
];

const companyLinks = [
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--cs-surface)",
        borderTop: "1px solid rgba(0,212,255,0.07)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,212,255,0.2) 0%, rgba(0,255,157,0.15) 100%)",
                  border: "1px solid rgba(0,212,255,0.3)",
                }}
              >
                <Shield size={16} style={{ color: "var(--cs-accent)" }} />
              </div>
              <span
                className="font-display font-semibold text-sm tracking-tight"
                style={{ color: "var(--cs-text)" }}
              >
                Cloud Sentinel Technologies
              </span>
            </div>
            <p className="text-xs leading-relaxed mb-5" style={{ color: "var(--cs-muted)" }}>
              Cloud Security • Vulnerability Management • AI SRE Automation
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--cs-muted)" }}>
              Helping engineering teams secure, monitor, and optimize their cloud
              infrastructure — through practical expertise and AI-driven tooling.
            </p>
          </div>

          {/* Services */}
          <div>
            <p
              className="text-xs font-medium uppercase tracking-widest mb-4"
              style={{ color: "var(--cs-accent)" }}
            >
              Services
            </p>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l}>
                  <a
                    href="#services"
                    className="text-xs transition-colors"
                    style={{ color: "var(--cs-muted)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--cs-text)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--cs-muted)")
                    }
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <p
              className="text-xs font-medium uppercase tracking-widest mb-4"
              style={{ color: "var(--cs-accent)" }}
            >
              Solutions
            </p>
            <ul className="space-y-2.5">
              {solutionLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-xs font-mono transition-colors"
                    style={{ color: "var(--cs-muted)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--cs-text)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--cs-muted)")
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p
              className="text-xs font-medium uppercase tracking-widest mb-4"
              style={{ color: "var(--cs-accent)" }}
            >
              Company
            </p>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-xs transition-colors"
                    style={{ color: "var(--cs-muted)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--cs-text)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--cs-muted)")
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(0,212,255,0.07)" }}
        >
          <p className="text-xs" style={{ color: "var(--cs-muted)" }}>
            © {new Date().getFullYear()} Cloud Sentinel Technologies. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "var(--cs-muted)" }}>
            Cloud Security · Vulnerability Management · AI SRE Automation
          </p>
        </div>
      </div>
    </footer>
  );
}
