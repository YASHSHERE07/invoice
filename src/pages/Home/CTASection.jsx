import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeUp } from "./shared.jsx";

/* ── Google Fonts (same as FeaturesSection) ── */
if (typeof document !== "undefined" && !document.getElementById("feat-fonts")) {
  const l = document.createElement("link");
  l.id = "feat-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap";
  document.head.appendChild(l);
}

export default function CTASection() {
  return (
    <FadeUp className="mx-auto mt-24 max-w-2xl px-4">
      <motion.div
        whileHover={{ scale: 1.012, y: -2 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="relative overflow-hidden rounded-3xl bg-white shadow-[0_8px_48px_rgba(0,0,0,0.08)] border border-slate-200/80"
        style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
      >
        {/* Soft dot grid background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, #e2e8f0 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Top gradient wash */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.07) 0%, transparent 70%)",
          }}
        />

        {/* Animated top accent bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0 }}
          className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400 rounded-t-3xl"
        />

        {/* Content */}
        <div className="relative z-10 px-10 py-12 text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 flex justify-center"
          >
            <span
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-indigo-500"
              />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
                Free · No login required
              </span>
            </span>
          </motion.div>

          {/* Icon */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.45,
              delay: 0.15,
              type: "spring",
              stiffness: 260,
            }}
            className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-500/25"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="white"
              strokeWidth="1.7"
              className="h-6 w-6"
            >
              <path d="M4 4h12M4 8h8M4 12h10M4 16h6" strokeLinecap="round" />
            </svg>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[34px] font-normal leading-tight tracking-tight text-slate-900"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Ready to build your{" "}
            <span className="italic" style={{ color: "rgba(99,102,241,0.85)" }}>
              first invoice?
            </span>
          </motion.h2>

          {/* Body copy */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mx-auto mt-4 max-w-sm text-[14px] font-light leading-relaxed text-slate-500"
          >
            Jump into the builder, pick a template, and start editing —
            everything you need lives in one tab. No account, no wait.
          </motion.p>

          {/* CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.33 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <Link
              to="/invoices"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-indigo-600 px-7 py-3 text-[13.5px] font-semibold text-white shadow-md shadow-indigo-500/25 transition-all duration-150 hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/30"
            >
              Start for free
              <motion.svg
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-3 w-3"
                animate={{ x: [0, 2, 0] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 1,
                }}
              >
                <path
                  d="M2 5h6M5.5 2.5L8 5l-2.5 2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </Link>

            <span
              className="text-[11px] tracking-[0.12em] text-slate-400 uppercase"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              No card · No account · Always free
            </span>
          </motion.div>

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex items-center justify-center gap-6 border-t border-slate-100 pt-7"
          >
            {[
              { icon: "⚡", label: "0ms preview" },
              { icon: "🔒", label: "Client-side only" },
              { icon: "📄", label: "A4 perfect" },
            ].map((t) => (
              <div key={t.label} className="flex items-center gap-1.5">
                <span className="text-[13px]">{t.icon}</span>
                <span
                  className="text-[11px] font-medium text-slate-400 tracking-[0.06em]"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {t.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </FadeUp>
  );
}
