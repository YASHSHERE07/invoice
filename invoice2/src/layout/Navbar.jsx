import { Link, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useState, useRef } from "react";

/* ── Google Fonts ── */
if (typeof document !== "undefined" && !document.getElementById("nav-fonts")) {
  const l = document.createElement("link");
  l.id = "nav-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap";
  document.head.appendChild(l);
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Invoices", href: "/invoices" },
  { label: "Features", href: "/features" },
];

/* ── Magnetic hover nav item ── */
function NavItem({ link, isActive }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  function handleMouseMove(e) {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.22);
    y.set((e.clientY - cy) * 0.22);
  }
  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setHovered(false);
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      transition={{ type: "spring", stiffness: 350, damping: 28 }}
      className="relative"
    >
      <Link
        to={link.href}
        className="relative block px-4 py-2 rounded-xl overflow-hidden"
      >
        {/* Hover fill — slides up from bottom */}
        <motion.div
          className="absolute inset-0 rounded-xl"
          initial={false}
          animate={{
            scaleY: hovered ? 1 : 0,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          // Use a light frosted fill
          style={{
            background: "rgba(255,255,255,0.07)",
            borderRadius: "12px",
            originY: 1,
          }}
        />

        {/* Active pill — always visible when active */}
        {isActive && (
          <motion.div
            layoutId="navActive"
            className="absolute inset-0 rounded-xl"
            style={{
              background: "rgba(99,102,241,0.18)",
              border: "1px solid rgba(99,102,241,0.28)",
            }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}

        {/* Label */}
        <motion.span
          animate={{
            color: isActive
              ? "#a5b4fc"
              : hovered
                ? "rgba(255,255,255,0.9)"
                : "rgba(255,255,255,0.35)",
            y: hovered && !isActive ? -1 : 0,
          }}
          transition={{ duration: 0.18 }}
          className="relative font-['DM_Mono'] text-[10.5px] uppercase tracking-[0.2em]"
        >
          {link.label}
        </motion.span>

        {/* Active dot — bottom center */}
        {isActive && (
          <motion.div
            layoutId="navDot"
            className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-[3px] w-3 rounded-full bg-indigo-400"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
      </Link>
    </motion.div>
  );
}

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className="sticky top-0 z-50"
        style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
      >
        {/* Glass base */}
        <div
          className="absolute inset-0 bg-neutral-900"
          style={{
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
          }}
        />

        {/* Subtle grid lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Bottom border with center glow */}
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.5) 40%, rgba(139,92,246,0.5) 60%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          {/* ── Logo ── */}
          <Link to="/" className="group flex items-center gap-3">
            {/* Animated logo mark */}
            <motion.div
              whileHover={{ rotate: 8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="relative flex h-8 w-8 items-center justify-center rounded-xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(99,102,241,0.25) 0%, rgba(139,92,246,0.15) 100%)",
                border: "1px solid rgba(99,102,241,0.35)",
              }}
            >
              {/* Inner glow */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 40% 40%, rgba(99,102,241,0.3), transparent 70%)",
                }}
              />
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="url(#logoGrad)"
                strokeWidth="1.5"
                className="relative h-3.5 w-3.5"
              >
                <defs>
                  <linearGradient
                    id="logoGrad"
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
            </motion.div>

            <div className="flex flex-col leading-none">
              <motion.span
                animate={{ opacity: 1 }}
                className="font-['DM_Serif_Display'] text-[17px] italic text-white/90 transition-colors duration-200 group-hover:text-white"
              >
                InvoiceFlow
              </motion.span>
              <span className="font-['DM_Mono'] text-[8px] uppercase tracking-[0.28em] text-white/20">
                builder
              </span>
            </div>
          </Link>

          {/* ── Nav ── */}
          <nav className="hidden items-center gap-0.5 sm:flex">
            {/* Pill container */}
            <div
              className="relative flex items-center gap-5.5 px-10 rounded-2xl p-1"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {navLinks.map((link) => (
                <NavItem
                  key={link.href}
                  link={link}
                  isActive={location.pathname === link.href}
                />
              ))}
            </div>
          </nav>

          {/* ── Right ── */}
          <div className="flex items-center gap-2">
         

            {/* CTA — morphing border button */}
            <Link to="/invoices" className="group relative">
              <motion.div
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 340, damping: 22 }}
                className="relative flex items-center gap-2 overflow-hidden rounded-xl px-4 py-2"
                style={{
                  background:
                    "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                  boxShadow:
                    "0 0 0 1px rgba(99,102,241,0.4), 0 4px 20px rgba(99,102,241,0.3)",
                }}
              >
                {/* Animated shine sweep */}
                <motion.div
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: "-100%", skewX: "-15deg", opacity: 0 }}
                  whileHover={{ x: "200%", opacity: 1 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
                    width: "50%",
                  }}
                />
                <span className="font-['DM_Mono'] text-[10px] font-medium uppercase tracking-[0.18em] text-white">
                  Launch builder
                </span>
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
              </motion.div>
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="flex h-8 w-8 sm:hidden items-center justify-center rounded-xl border border-white/08 text-white/35 hover:bg-white/5 hover:text-white/60 transition-colors"
            >
              <motion.svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-4 w-4"
                animate={{ rotate: mobileOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {mobileOpen ? (
                  <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
                ) : (
                  <path d="M2 4h12M2 8h12M2 12h12" strokeLinecap="round" />
                )}
              </motion.svg>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[54px] z-30 sm:hidden"
              style={{ background: "rgba(0,0,0,0.4)" }}
            />

            {/* Menu panel */}
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-4 top-[62px] z-40 sm:hidden rounded-2xl overflow-hidden"
              style={{
                background: "rgba(10,10,20,0.96)",
                backdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
                fontFamily: "'DM Sans', system-ui, sans-serif",
              }}
            >
              {/* Glow inside */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(99,102,241,0.08), transparent 70%)",
                }}
              />

              <nav className="relative flex flex-col p-2.5 gap-1">
                {navLinks.map((link, i) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.22 }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors"
                        style={{
                          background: isActive
                            ? "rgba(99,102,241,0.14)"
                            : "transparent",
                          border: isActive
                            ? "1px solid rgba(99,102,241,0.22)"
                            : "1px solid transparent",
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            background: isActive
                              ? "#818cf8"
                              : "rgba(255,255,255,0.15)",
                          }}
                        />
                        <span
                          className="font-['DM_Mono'] text-[11px] uppercase tracking-[0.2em]"
                          style={{
                            color: isActive
                              ? "#a5b4fc"
                              : "rgba(255,255,255,0.38)",
                          }}
                        >
                          {link.label}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Mobile CTA */}
                <div
                  className="mt-1 pt-2.5 border-t"
                  style={{ borderColor: "rgba(255,255,255,0.06)" }}
                >
                  <Link
                    to="/invoices"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 font-['DM_Mono'] text-[10.5px] font-medium uppercase tracking-[0.18em] text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                      boxShadow: "0 4px 16px rgba(99,102,241,0.3)",
                    }}
                  >
                    Launch builder
                    <svg
                      viewBox="0 0 10 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-2.5 w-2.5"
                    >
                      <path
                        d="M2 5h6M5.5 2.5L8 5l-2.5 2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
