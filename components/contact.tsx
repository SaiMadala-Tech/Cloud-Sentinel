"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, ShieldCheck, Clock, FileText } from "lucide-react";

const platforms = [
  "AWS",
  "Azure",
  "GCP",
  "Kubernetes / EKS",
  "Kubernetes / AKS",
  "Multiple platforms",
  "Not sure yet",
];

const promises = [
  { icon: Clock, text: "Response within 1 business day" },
  { icon: ShieldCheck, text: "No obligation, no sales pressure" },
  { icon: FileText, text: "Free initial infrastructure review summary" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    platform: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputBase: React.CSSProperties = {
    background: "rgba(0,212,255,0.04)",
    border: "1px solid rgba(0,212,255,0.14)",
    borderRadius: "0.75rem",
    color: "var(--cs-text)",
    padding: "0.75rem 1rem",
    width: "100%",
    fontSize: "0.875rem",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      className="section-pad"
      style={{ background: "var(--cs-ground)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="lg:sticky lg:top-24">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="eyebrow mb-5 inline-block"
            >
              Contact
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display font-bold leading-tight mb-4"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--cs-text)" }}
            >
              Request a Cloud
              <br />
              Security Review
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-sm leading-relaxed mb-10"
              style={{ color: "var(--cs-muted)" }}
            >
              Tell us about your environment and what you&apos;re trying to improve.
              We&apos;ll review your setup and come back with a practical assessment —
              no pitch deck, no vague recommendations.
            </motion.p>

            <div className="flex flex-col gap-5">
              {promises.map((p, i) => (
                <motion.div
                  key={p.text}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(0,212,255,0.08)",
                      border: "1px solid rgba(0,212,255,0.18)",
                    }}
                  >
                    <p.icon size={16} style={{ color: "var(--cs-accent)" }} />
                  </div>
                  <span className="text-sm" style={{ color: "var(--cs-muted)" }}>
                    {p.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {submitted ? (
              <div
                className="rounded-2xl p-10 text-center"
                style={{
                  background: "rgba(0,255,157,0.05)",
                  border: "1px solid rgba(0,255,157,0.2)",
                }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{
                    background: "rgba(0,255,157,0.12)",
                    border: "1px solid rgba(0,255,157,0.3)",
                  }}
                >
                  <ShieldCheck size={24} style={{ color: "var(--cs-green)" }} />
                </div>
                <h3
                  className="font-display font-semibold text-xl mb-3"
                  style={{ color: "var(--cs-text)" }}
                >
                  Request received
                </h3>
                <p className="text-sm" style={{ color: "var(--cs-muted)" }}>
                  We&apos;ll review your details and respond within one business day
                  with next steps and any clarifying questions.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: "var(--cs-muted)" }}
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                      style={inputBase}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor =
                          "rgba(0,212,255,0.45)")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor =
                          "rgba(0,212,255,0.14)")
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: "var(--cs-muted)" }}
                    >
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      placeholder="Acme Corp"
                      value={form.company}
                      onChange={handleChange}
                      style={inputBase}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor =
                          "rgba(0,212,255,0.45)")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor =
                          "rgba(0,212,255,0.14)")
                      }
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "var(--cs-muted)" }}
                  >
                    Work Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={handleChange}
                    style={inputBase}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor =
                        "rgba(0,212,255,0.45)")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor =
                        "rgba(0,212,255,0.14)")
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="platform"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "var(--cs-muted)" }}
                  >
                    Primary Cloud Platform
                  </label>
                  <select
                    id="platform"
                    name="platform"
                    value={form.platform}
                    onChange={handleChange}
                    style={{
                      ...inputBase,
                      appearance: "none",
                      cursor: "pointer",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor =
                        "rgba(0,212,255,0.45)")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor =
                        "rgba(0,212,255,0.14)")
                    }
                  >
                    <option value="" style={{ background: "#0D1526" }}>
                      Select platform
                    </option>
                    {platforms.map((pl) => (
                      <option
                        key={pl}
                        value={pl}
                        style={{ background: "#0D1526" }}
                      >
                        {pl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "var(--cs-muted)" }}
                  >
                    Tell us about your environment
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="What are you trying to improve? Any specific concerns around security, cost, or reliability?"
                    value={form.message}
                    onChange={handleChange}
                    style={{ ...inputBase, resize: "vertical" }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor =
                        "rgba(0,212,255,0.45)")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor =
                        "rgba(0,212,255,0.14)")
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF 0%, #0099BB 100%)",
                    color: "#080D1A",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow =
                      "0 0 28px rgba(0,212,255,0.4)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.boxShadow = "none")
                  }
                >
                  <Send size={16} />
                  Request Cloud Security Review
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
