"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Shield } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(8, 13, 26, 0.88)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,212,255,0.08)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
            style={{
              background: "linear-gradient(135deg, rgba(0,212,255,0.2) 0%, rgba(0,255,157,0.15) 100%)",
              border: "1px solid rgba(0,212,255,0.3)",
            }}
          >
            <Shield size={16} style={{ color: "var(--cs-accent)" }} />
          </div>
          <span
            className="font-display font-semibold text-[0.95rem] tracking-tight"
            style={{ color: "var(--cs-text)" }}
          >
            Cloud Sentinel
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm transition-colors duration-200"
                style={{ color: "var(--cs-muted)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--cs-text)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--cs-muted)")
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="text-sm px-4 py-2 rounded-lg font-medium transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, #00D4FF 0%, #00B8D9 100%)",
              color: "#080D1A",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 20px rgba(0,212,255,0.35)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
          >
            Schedule Security Review
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg transition-colors"
          style={{ color: "var(--cs-muted)" }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden"
            style={{
              background: "rgba(8,13,26,0.96)",
              borderBottom: "1px solid rgba(0,212,255,0.08)",
            }}
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-2.5 px-3 rounded-lg text-sm transition-colors"
                  style={{ color: "var(--cs-muted)" }}
                  onClick={() => setMenuOpen(false)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--cs-text)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--cs-muted)")
                  }
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-3 py-2.5 px-3 rounded-lg text-sm font-medium text-center"
                style={{
                  background: "linear-gradient(135deg, #00D4FF 0%, #00B8D9 100%)",
                  color: "#080D1A",
                }}
                onClick={() => setMenuOpen(false)}
              >
                Schedule Security Review
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
