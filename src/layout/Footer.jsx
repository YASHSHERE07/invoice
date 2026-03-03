import { Link } from "react-router-dom";
import { motion } from "framer-motion";

/* ── Google Fonts ── */
if (typeof document !== "undefined" && !document.getElementById("nav-fonts")) {
  const l = document.createElement("link");
  l.id = "nav-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap";
  document.head.appendChild(l);
}

const columns = [
  {
    heading: "Product",
    links: [
      { label: "Invoice Builder", href: "/invoices" },
      { label: "Templates", href: "/features#templates" },
      { label: "Live Preview", href: "/features#preview" },
      { label: "GST Totals", href: "/features#gst" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "Features", href: "/features" },
      { label: "How it works", href: "/#how" },
      { label: "Settings", href: "/settings" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookie policy", href: "/cookies" },
    ],
  },
];

const currencies = ["₹ INR", "$ USD", "€ EUR", "£ GBP"];

function FooterLink({ href, children }) {
  return (
    <motion.div
      whileHover={{ x: 3 }}
      transition={{ type: "spring", stiffness: 400, damping: 26 }}
    >
      <Link
        to={href}
        className="group flex items-center gap-1.5 font-['DM_Sans'] text-[12.5px] font-light transition-colors duration-150"
        style={{ color: "rgba(255,255,255,0.32)" }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.color = "rgba(255,255,255,0.75)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.color = "rgba(255,255,255,0.32)")
        }
      >
        <motion.span className="h-px w-0 rounded-full bg-indigo-400 transition-all duration-200 group-hover:w-3" />
        {children}
      </Link>
    </motion.div>
  );
}

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: "#06060c",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      {/* Noise grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px",
        }}
      />

      {/* Top indigo glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.55) 40%, rgba(139,92,246,0.55) 60%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 -top-px h-24"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(99,102,241,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* ── Upper block ── */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div className="flex flex-col gap-6">
            {/* Logo */}
            <Link to="/" className="group flex items-center gap-3 w-fit">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(139,92,246,0.15))",
                  border: "1px solid rgba(99,102,241,0.3)",
                }}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="url(#fGrad)"
                  strokeWidth="1.5"
                  className="h-3.5 w-3.5"
                >
                  <defs>
                    <linearGradient
                      id="fGrad"
                      x1="0"
                      y1="0"
                      x2="16"
                      y2="16"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#a5b4fc" />
                      <stop offset="100%" stopColor="#c4b5fd" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M3 3h10M3 6.5h7M3 10h8M3 13.5h5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span
                className="text-[18px] italic text-white/85 transition-colors duration-200 group-hover:text-white"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                InvoiceFlow
              </span>
            </Link>

            <p
              className="max-w-[220px] font-['DM_Sans'] text-[12.5px] font-light leading-relaxed"
              style={{ color: "rgba(255,255,255,0.28)" }}
            >
              Build, preview, and print professional invoices — entirely in the
              browser. No account. No server.
            </p>

            {/* Currency chips */}
            <div>
              <p
                className="mb-2 font-['DM_Mono'] text-[9px] uppercase tracking-[0.24em]"
                style={{ color: "rgba(255,255,255,0.2)" }}
              >
                Supported currencies
              </p>
              <div className="flex flex-wrap gap-1.5">
                {currencies.map((c) => (
                  <span
                    key={c}
                    className="rounded-lg px-2.5 py-1 font-['DM_Mono'] text-[9.5px] font-medium"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.35)",
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Status dot */}
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <motion.span
                  animate={{ scale: [1, 1.9, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span
                className="font-['DM_Mono'] text-[9.5px] uppercase tracking-[0.18em]"
                style={{ color: "rgba(255,255,255,0.22)" }}
              >
                All systems live
              </span>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <p
                className="font-['DM_Mono'] text-[9.5px] uppercase tracking-[0.26em]"
                style={{ color: "rgba(255,255,255,0.2)" }}
              >
                {col.heading}
              </p>
              <div className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <FooterLink key={l.label} href={l.href}>
                    {l.label}
                  </FooterLink>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Divider ── */}
        <div
          className="h-px"
          style={{ background: "rgba(255,255,255,0.05)" }}
        />

        {/* ── Bottom bar ── */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          {/* Copyright */}
          <p
            className="font-['DM_Mono'] text-[10px] uppercase tracking-[0.2em]"
            style={{ color: "rgba(255,255,255,0.16)" }}
          >
            © {new Date().getFullYear()} InvoiceFlow · Client-side only
          </p>

          {/* Center — stat pills */}
          <div className="flex items-center gap-4">
            {[
              { v: "0ms", l: "preview lag" },
              { v: "0", l: "server calls" },
              { v: "∞", l: "free forever" },
            ].map((s) => (
              <div key={s.l} className="flex items-baseline gap-1">
                <span
                  className="font-['DM_Serif_Display'] text-[14px] italic"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {s.v}
                </span>
                <span
                  className="font-['DM_Mono'] text-[8.5px] uppercase tracking-[0.14em]"
                  style={{ color: "rgba(255,255,255,0.16)" }}
                >
                  {s.l}
                </span>
              </div>
            ))}
          </div>

          {/* Right — CTA */}
          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 22 }}
          >
            <Link
              to="/invoices"
              className="inline-flex items-center gap-2 overflow-hidden rounded-xl px-4 py-2 font-['DM_Mono'] text-[9.5px] font-medium uppercase tracking-[0.18em] text-white"
              style={{
                background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                boxShadow:
                  "0 0 0 1px rgba(99,102,241,0.35), 0 4px 16px rgba(99,102,241,0.25)",
              }}
            >
              Launch builder
              <motion.svg
                viewBox="0 0 10 10"
                fill="none"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="1.8"
                className="h-2.5 w-2.5"
                animate={{ x: [0, 2, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 1.2,
                }}
              >
                <path
                  d="M2 5h6M5.5 2.5L8 5l-2.5 2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
