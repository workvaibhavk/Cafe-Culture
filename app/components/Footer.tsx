"use client";
import { useState } from "react";
import { Send } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Signature Drinks", href: "#drinks" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <footer
      className="clip-diagonal-top pt-24 pb-12 px-6 md:px-12 lg:px-24"
      style={{ background: "var(--dark-roast)" }}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <p
                className="display-serif text-4xl"
                style={{ color: "var(--cream)" }}
              >
                Lumière
              </p>
              <p
                className="section-label text-[9px] mt-1"
                style={{ color: "var(--sage)" }}
              >
                Café & Roastery
              </p>
            </div>
            <p
              className="font-sans text-sm leading-relaxed max-w-xs mt-4"
              style={{ color: "rgba(245,240,232,0.5)" }}
            >
              A space where craft, community, and the perfect cup come together.
              Roasting single-origin coffees since 2012.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    border: "1px solid rgba(200,168,130,0.2)",
                    color: "var(--latte)",
                    cursor: "none",
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="font-sans text-xs font-600 tracking-widest uppercase mb-6"
              style={{ color: "var(--sage)" }}
            >
              Navigate
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm transition-colors duration-200 hover:underline"
                    style={{ color: "rgba(245,240,232,0.6)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p
              className="font-sans text-xs font-600 tracking-widest uppercase mb-6"
              style={{ color: "var(--sage)" }}
            >
              Newsletter
            </p>
            <p
              className="font-sans text-sm leading-relaxed mb-5"
              style={{ color: "rgba(245,240,232,0.5)" }}
            >
              Seasonal menus, brewing guides & rare origin drops — straight to
              your inbox.
            </p>
            {submitted ? (
              <p
                className="italic-serif text-lg"
                style={{ color: "var(--latte)" }}
              >
                Thank you — you&apos;re on the list.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex"
                aria-label="Newsletter signup"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-4 py-3 font-sans text-xs outline-none"
                  style={{
                    background: "rgba(245,240,232,0.06)",
                    border: "1px solid rgba(200,168,130,0.2)",
                    borderRight: "none",
                    color: "var(--cream)",
                    cursor: "none",
                  }}
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="px-4 py-3 transition-opacity hover:opacity-90"
                  style={{ background: "var(--latte)", cursor: "none" }}
                  aria-label="Subscribe"
                >
                  <Send size={14} style={{ color: "var(--espresso)" }} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div
          className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: "rgba(200,168,130,0.1)" }}
        >
          <p
            className="font-sans text-xs"
            style={{ color: "rgba(245,240,232,0.3)" }}
          >
            © 2024 Café Culture & Roastery. All rights reserved.
          </p>
          <p
            className="italic-serif text-sm"
            style={{ color: "rgba(200,168,130,0.4)" }}
          >
            Crafted with love in Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
}
