import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ── Google Fonts ── */
if (typeof document !== "undefined" && !document.getElementById("hero-fonts")) {
  const l = document.createElement("link");
  l.id = "hero-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap";
  document.head.appendChild(l);
}

/* ── Data ── */
const CURRENCIES = [
  { sym: "$",   label: "USD",   color: "#16a34a" },
  { sym: "€",   label: "EUR",   color: "#2563eb" },
  { sym: "₹",   label: "INR",   color: "#ea580c" },
  { sym: "◎",   label: "USDC",  color: "#2775ca" },
  { sym: "Ξ",   label: "ETH",   color: "#627eea" },
  { sym: "£",   label: "GBP",   color: "#7c3aed" },
  { sym: "◎",   label: "SOL",   color: "#9945ff" },
  { sym: "¥",   label: "JPY",   color: "#dc2626" },
  { sym: "₿",   label: "BTC",   color: "#d97706" },
  { sym: "د.إ", label: "AED",   color: "#0d9488" },
];

const INVOICE_LINES = [
  { name: "Brand Design",    qty: 1, rate: 4800, gst: 18 },
  { name: "Motion Graphics", qty: 3, rate: 1200, gst: 18 },
  { name: "Dev Handoff",     qty: 1, rate: 2400, gst: 18 },
];

const FLOAT_BADGES = [
  { sym: "S", label: "Banks", color: "#635bff", pos: "top-[-14px] left-[-28px]", delay: 0.70 },
  { sym: "◎", label: "USDC",   color: "#2775ca", pos: "bottom-[-14px] left-[-36px]", delay: 0.85 },
  { sym: "↗", label: "UPI",    color: "#16a34a", pos: "top-[-20px] right-[12px]",  delay: 0.78 },
  { sym: "Ξ", label: "ETH",    color: "#627eea", pos: "bottom-[-18px] right-[-4px]", delay: 1.00 },
];

const NAV_LINKS = ["Templates", "Pricing", "About", "Blog"];

/* ── Motion variants ── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

/* ── fmt ── */
const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const subtotal = INVOICE_LINES.reduce((s, l) => s + l.qty * l.rate, 0);
const tax      = INVOICE_LINES.reduce((s, l) => s + l.qty * l.rate * (l.gst / 100), 0);
const total    = subtotal + tax;

/* ════════════════════════════════════════════
   Sub-components
════════════════════════════════════════════ */

/* Cursor spotlight */
function CursorSpotlight() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 100, damping: 22 });
  const sy = useSpring(y, { stiffness: 100, damping: 22 });

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      style={{ left: sx, top: sy, translateX: "-50%", translateY: "-50%" }}
      className="pointer-events-none fixed z-0 h-[500px] w-[500px] rounded-full"
    >
      <div
        className="h-full w-full rounded-full"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 68%)" }}
      />
    </motion.div>
  );
}

/* Marquee strip */
function MarqueeRow({ items, reverse = false, speed = 25 }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-white to-transparent" />

      <motion.div
        className="flex gap-2.5"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        style={{ width: "max-content" }}
      >
        {doubled.map((c, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2"
          >
            <span className="font-['Geist_Mono'] text-[15px] font-medium" style={{ color: c.color }}>
              {c.sym}
            </span>
            <span className="font-['Geist'] text-[11px] font-medium tracking-[0.1em] text-slate-400">
              {c.label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* Invoice card */
function InvoiceCard() {
  const [hoveredRow, setHoveredRow] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 44, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
      className="relative w-full max-w-[420px]"
    >
      {/* Floating payment method badges */}
      {FLOAT_BADGES.map((b) => (
        <motion.div
          key={b.label}
          initial={{ opacity: 0, scale: 0.65 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: b.delay, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.1, y: -3 }}
          className={`absolute z-10 ${b.pos} flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-md`}
        >
          <span className="font-['Geist_Mono'] text-[13px] font-medium" style={{ color: b.color }}>
            {b.sym}
          </span>
          <span className="font-['Geist'] text-[10px] font-medium text-slate-400">{b.label}</span>
        </motion.div>
      ))}

      {/* Card */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.10),0_4px_16px_rgba(0,0,0,0.06)]"
      >
        {/* Top accent */}
        <div className="h-[2px] bg-gradient-to-r from-indigo-500 via-violet-400 to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <div className="font-['Geist_Mono'] text-[8.5px] tracking-[0.22em] text-slate-300">INVOICE</div>
            <div className="mt-0.5 font-['Geist'] text-[13px] font-semibold text-slate-800">#INV-2026-042</div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1">
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.7, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
            />
            <span className="font-['Geist'] text-[10px] font-medium text-emerald-600">Live</span>
          </div>
        </div>

        {/* Parties */}
        <div className="grid grid-cols-2 border-b border-slate-100">
          {[{ label: "FROM", name: "Arclight Studio" }, { label: "TO", name: "Nova Digital" }].map((p, i) => (
            <div key={p.label} className={`px-5 py-3 ${i === 0 ? "border-r border-slate-100" : ""}`}>
              <div className="font-['Geist_Mono'] text-[8px] tracking-[0.2em] text-slate-300">{p.label}</div>
              <div className="mt-1 font-['Geist'] text-[12px] font-medium text-slate-600">{p.name}</div>
            </div>
          ))}
        </div>

        {/* Items */}
        <div className="px-5 py-3">
          <div className="mb-2 grid grid-cols-[1fr_auto_auto] gap-4">
            {["Item", "Qty", "Amount"].map((h) => (
              <div key={h} className="font-['Geist_Mono'] text-[8px] tracking-[0.18em] text-slate-300 uppercase">{h}</div>
            ))}
          </div>
          {INVOICE_LINES.map((line, i) => (
            <motion.div
              key={i}
              onHoverStart={() => setHoveredRow(i)}
              onHoverEnd={() => setHoveredRow(null)}
              animate={{ backgroundColor: hoveredRow === i ? "rgba(99,102,241,0.05)" : "rgba(0,0,0,0)" }}
              className="grid grid-cols-[1fr_auto_auto] gap-4 rounded-lg px-1 py-2"
            >
              <div>
                <div className="font-['Geist'] text-[11.5px] font-medium text-slate-700">{line.name}</div>
                <div className="mt-0.5 font-['Geist_Mono'] text-[9px] text-slate-300">GST {line.gst}%</div>
              </div>
              <div className="font-['Geist_Mono'] text-[11px] text-slate-400">{line.qty}</div>
              <div className="font-['Geist_Mono'] text-[11px] text-slate-600">{fmt(line.qty * line.rate)}</div>
            </motion.div>
          ))}
        </div>

        {/* Totals */}
        <div className="space-y-1 border-t border-slate-100 px-5 py-4">
          {[{ l: "Subtotal", v: fmt(subtotal) }, { l: "GST (18%)", v: fmt(tax) }].map((r) => (
            <div key={r.l} className="flex justify-between">
              <span className="font-['Geist'] text-[11px] text-slate-400">{r.l}</span>
              <span className="font-['Geist_Mono'] text-[11px] text-slate-400">{r.v}</span>
            </div>
          ))}
          <div className="flex items-baseline justify-between pt-2">
            <span className="font-['Geist'] text-[12px] font-semibold text-slate-700">Total Due</span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
              className="font-['Geist_Mono'] text-[20px] font-semibold text-slate-900"
            >
              {fmt(total)}
            </motion.span>
          </div>
        </div>

        {/* Pay CTA */}
        <div className="border-t border-slate-100 px-5 py-3">
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 font-['Geist'] text-[13px] font-semibold text-white shadow-md shadow-indigo-200"
          >
            Pay now
            <svg viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.8" className="h-3 w-3">
              <path d="M2 5h6M5.5 2.5L8 5l-2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>
      </motion.div>

      {/* Shadow blob */}
      <div className="pointer-events-none absolute -bottom-8 left-1/2 -z-10 h-16 w-4/5 -translate-x-1/2 rounded-full bg-indigo-200/40 blur-2xl" />
    </motion.div>
  );
}

/* ════════════════════════════════════════════
   Main Hero
════════════════════════════════════════════ */
export default function Hero() {
  return (
    <div
      className="relative   min-h-screen overflow-hidden bg-white"
      style={{ fontFamily: "'Geist', system-ui, sans-serif" }}
    >
      <CursorSpotlight />

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-50"
        style={{
          backgroundImage: `radial-gradient(circle, #e2e8f0 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top radial gradient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[560px]"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── NAV ── */}
   

      {/* ── HERO BODY ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-14 lg:px-16 lg:pt-16">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-start lg:justify-between">

          {/* ── LEFT copy ── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex max-w-xl flex-col gap-6 lg:pt-4"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5">
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                />
                <span className="font-['Geist'] text-[11px] font-medium tracking-[0.08em] text-slate-500">
                  Now live · 5,000+ businesses in 129 countries
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeUp}>
              <h1
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                className="text-[54px] font-normal leading-[1.04] tracking-[-0.02em] text-slate-900 lg:text-[68px]"
              >
                Get paid{" "}
                <span className="relative italic">
                  same day
                  {/* SVG squiggle underline */}
                  <motion.svg
                    viewBox="0 0 280 14"
                    fill="none"
                    className="absolute -bottom-1 left-0 w-full overflow-visible"
                    aria-hidden
                  >
                    <motion.path
                      d="M3 9C40 3 90 14 140 7C190 0 240 11 277 7"
                      stroke="url(#herogradient)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.95, ease: "easeOut" }}
                    />
                    <defs>
                      <linearGradient id="herogradient" x1="0" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </span>
              </h1>
            </motion.div>

            {/* Sub */}
            <motion.p
              variants={fadeUp}
              className="font-['Geist'] text-[16px] font-light leading-relaxed text-slate-500"
            >
              By sending customers the most flexible invoice on the planet. Let them pay in dollars, euros, rupees, or stablecoins — get paid however works best for you.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
              <motion.a
                href="#"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-['Geist'] text-[14px] font-semibold text-white shadow-lg shadow-indigo-200 transition"
              >
                Create invoice in seconds
                <svg viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.8" className="h-3 w-3">
                  <path d="M2 5h6M5.5 2.5L8 5l-2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.a>

              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-['Geist'] text-[14px] font-medium text-slate-600 shadow-sm transition hover:border-slate-300 hover:text-slate-800"
              >
                Browse templates
              </motion.a>
            </motion.div>

            {/* Trust row */}
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <div className="flex">
                {["#6366f1","#8b5cf6","#a855f7","#ec4899","#f43f5e"].map((c, i) => (
                  <div
                    key={i}
                    style={{ background: c, zIndex: 5 - i, marginLeft: i === 0 ? 0 : -8 }}
                    className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold text-white"
                  >
                    {["A","B","C","D","E"][i]}
                  </div>
                ))}
              </div>
              <span className="font-['Geist'] text-[12px] text-slate-400">
                Trusted by{" "}
                <span className="font-semibold text-slate-700">5,000+</span>{" "}
                freelancers &amp; businesses
              </span>
            </motion.div>

            {/* Stats row */}
            <motion.div variants={fadeUp} className="flex gap-3 pt-1">
              {[
                { label: "Countries", value: "129+", color: "text-indigo-600" },
                { label: "Currencies", value: "10+",  color: "text-violet-600" },
                { label: "Businesses", value: "5k+",  color: "text-emerald-600" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-center">
                  <div className={`font-['Geist'] text-[18px] font-bold ${s.color}`}>{s.value}</div>
                  <div className="font-['Geist'] text-[10px] text-slate-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT card ── */}
          <div className="relative flex flex-1 items-start justify-center lg:justify-end">
            <InvoiceCard />
          </div>
        </div>

        {/* ── MARQUEE ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-20 space-y-2.5"
        >
          <p className="mb-5 text-center font-['Geist'] text-[10.5px] font-medium uppercase tracking-[0.18em] text-slate-300">
            Accept any currency · Get paid your way
          </p>
          <MarqueeRow items={CURRENCIES} speed={24} />
          <MarqueeRow items={[...CURRENCIES].reverse()} speed={30} reverse />
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none relative z-10 mt-6 h-24 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}