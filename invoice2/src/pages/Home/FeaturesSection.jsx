import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Google Fonts ── */
if (typeof document !== "undefined" && !document.getElementById("feat-fonts")) {
  const l = document.createElement("link");
  l.id = "feat-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap";
  document.head.appendChild(l);
}

const features = [
  {
    index: "01",
    title: "Live Preview",
    sub: "Real-time A4 canvas",
    description:
      "Every keystroke, every toggle, every currency switch reflects on the A4 frame in under a single frame. No debounce, no spinner — the preview is always true.",
    tag: "0ms delay",
    stat: "60",
    statSuffix: "fps",
    statLabel: "render rate",
    accent: "#6366f1",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8M8 11h5M8 15h6" strokeLinecap="round" />
        <circle cx="18" cy="18" r="4" />
        <path d="M18 16.5v3M16.5 18h3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    index: "02",
    title: "Print-ready",
    sub: "A4 & letter perfect",
    description:
      "Built with fold-safe margins, CMYK-safe colors, and bleed-aware layout. Export to PDF and it prints exactly as designed — no browser scaling quirks.",
    tag: "A4 native",
    stat: "100",
    statSuffix: "%",
    statLabel: "print fidelity",
    accent: "#10b981",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M8 7h8M8 11h8M8 15h5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    index: "03",
    title: "Template Harmony",
    sub: "3 layouts, one dataset",
    description:
      "Switch between Simple, Dark, and Compact at any point in your workflow. Your form data, line items, and totals survive every template change intact.",
    tag: "3 layouts",
    stat: "3",
    statSuffix: "×",
    statLabel: "templates",
    accent: "#8b5cf6",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <rect x="3" y="6" width="8" height="12" rx="1.5" />
        <rect x="13" y="6" width="8" height="12" rx="1.5" />
        <path d="M11 12h2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    index: "04",
    title: "No Backend",
    sub: "Fully client-side",
    description:
      "Zero server calls. Zero accounts. Zero wait. The entire invoice engine runs in your browser — data never leaves your machine unless you choose to export.",
    tag: "100% client",
    stat: "0",
    statSuffix: "",
    statLabel: "server calls",
    accent: "#f43f5e",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path
          d="M12 3C7.03 3 3 7.03 3 12s4.03 9 9 9 9-4.03 9-9"
          strokeLinecap="round"
        />
        <path d="M16 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 8h-7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    index: "05",
    title: "GST-aware Totals",
    sub: "Live tax cascade",
    description:
      "CGST, SGST, IGST, discounts, and rounding cascade from a single source of truth. Change any rate or item and watch every derived total update immediately.",
    tag: "Auto-calc",
    stat: "5",
    statSuffix: "+",
    statLabel: "tax modes",
    accent: "#f59e0b",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path d="M4 6h16M4 12h11M4 18h13" strokeLinecap="round" />
        <path
          d="M17 15l3 2.5-3 2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    index: "06",
    title: "Multi-currency",
    sub: "Symbol, format, amount",
    description:
      "Switch INR → USD → EUR → GBP and every number — symbol placement, thousands separator, decimal format — updates in one pass across the entire document.",
    tag: "4 currencies",
    stat: "4",
    statSuffix: "",
    statLabel: "currencies",
    accent: "#0ea5e9",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <circle cx="12" cy="12" r="9" />
        <path
          d="M12 7v10M9 9.5C9 8.1 10.3 7.5 12 7.5s3 .6 3 2-1.3 2-3 2-3 .4-3 2S10.3 16.5 12 16.5s3-.6 3-2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

/* ── Counter ── */
function Counter({ value, suffix }) {
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    const num = parseFloat(value);
    if (isNaN(num)) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const total = 32;
    const tick = () => {
      frame++;
      const ease = 1 - Math.pow(1 - frame / total, 3);
      setDisplay(Math.round(num * ease).toString());
      if (frame < total) requestAnimationFrame(tick);
      else setDisplay(value);
    };
    requestAnimationFrame(tick);
  }, [value]);
  return (
    <>
      {display}
      {suffix}
    </>
  );
}

/* ── Right detail panel ── */
function DetailPanel({ feature }) {
  return (
    <motion.div
      key={feature.index}
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -28 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col justify-between p-10"
    >
      <div className="flex flex-col gap-7">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="flex h-14 w-14 items-center justify-center rounded-2xl border"
          style={{
            borderColor: `${feature.accent}30`,
            background: `${feature.accent}12`,
            color: feature.accent,
          }}
        >
          {feature.icon}
        </motion.div>

        {/* Label + title */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mb-2 font-['DM_Mono'] text-[10.5px] uppercase tracking-[0.24em]"
            style={{ color: feature.accent }}
          >
            {feature.sub}
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="font-['DM_Serif_Display'] text-[38px] italic leading-[1.1] text-slate-900"
          >
            {feature.title}
          </motion.h3>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="font-['DM_Sans'] text-[14px] font-light leading-[1.8] text-slate-500"
        >
          {feature.description}
        </motion.p>

        {/* Tag */}
        <motion.span
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.28 }}
          className="self-start rounded-full px-3.5 py-1.5 font-['DM_Mono'] text-[10px] font-medium uppercase tracking-[0.16em]"
          style={{
            background: `${feature.accent}12`,
            color: feature.accent,
            border: `1px solid ${feature.accent}28`,
          }}
        >
          {feature.tag}
        </motion.span>
      </div>

      {/* Stat */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-10 flex items-end gap-2 border-t pt-8"
        style={{ borderColor: "rgba(0,0,0,0.07)" }}
      >
        <span
          className="font-['DM_Serif_Display'] text-[64px] leading-none tracking-tight"
          style={{ color: feature.accent }}
        >
          <Counter value={feature.stat} suffix={feature.statSuffix} />
        </span>
        <span className="mb-2 font-['DM_Mono'] text-[10px] uppercase tracking-[0.16em] text-slate-400">
          {feature.statLabel}
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ── List row ── */
function FeatureRow({ feature, isActive, onClick, i }) {
  const [hovered, setHovered] = useState(false);
  const lit = isActive || hovered;

  return (
    <motion.button
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.42,
        delay: i * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative w-full text-left"
    >
      {/* Bg fill */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        animate={{
          background: isActive
            ? `${feature.accent}0c`
            : hovered
              ? "rgba(0,0,0,0.025)"
              : "transparent",
        }}
        transition={{ duration: 0.18 }}
      />

      {/* Left accent bar */}
      <motion.div
        className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full"
        animate={{ opacity: isActive ? 1 : 0, scaleY: isActive ? 1 : 0.3 }}
        style={{ background: feature.accent, originY: 0 }}
        transition={{ duration: 0.28 }}
      />

      <div className="relative flex items-center gap-4 py-4 px-5">
        {/* Index */}
        <span
          className="w-6 shrink-0 font-['DM_Mono'] text-[10.5px] tracking-[0.1em] transition-colors duration-200"
          style={{ color: lit ? feature.accent : "rgba(0,0,0,0.22)" }}
        >
          {feature.index}
        </span>

        {/* Icon */}
        <motion.span
          animate={{ color: lit ? feature.accent : "rgba(0,0,0,0.22)" }}
          transition={{ duration: 0.18 }}
          className="shrink-0"
        >
          {feature.icon}
        </motion.span>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <motion.span
            animate={{ color: lit ? "#0f172a" : "rgba(0,0,0,0.45)" }}
            transition={{ duration: 0.18 }}
            className="block font-['DM_Sans'] text-[14px] font-medium"
          >
            {feature.title}
          </motion.span>
          <motion.span
            animate={{ color: lit ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0.25)" }}
            transition={{ duration: 0.18 }}
            className="block font-['DM_Sans'] text-[11.5px] font-light"
          >
            {feature.sub}
          </motion.span>
        </div>

        {/* Arrow */}
        <motion.svg
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-3 w-3 shrink-0"
          animate={{
            x: isActive ? 0 : -6,
            opacity: isActive ? 1 : 0,
            color: feature.accent,
          }}
          transition={{ duration: 0.2 }}
        >
          <path
            d="M2 5h6M5.5 2.5L8 5l-2.5 2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </div>

      {/* Separator */}
      <div className="mx-5 h-px" style={{ background: "rgba(0,0,0,0.06)" }} />
    </motion.button>
  );
}

/* ══════════════════ MAIN ══════════════════ */
export default function FeaturesSection() {
  const [active, setActive] = useState(0);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background: "#F8F9FB",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Reactive ambient glow */}
      <motion.div
        animate={{
          background: `radial-gradient(ellipse 55% 65% at 72% 50%, ${features[active].accent}09 0%, transparent 70%)`,
        }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Top rule */}
      <div className="absolute inset-x-0 top-0 h-px bg-slate-200" />

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-14 flex items-end justify-between border-b border-slate-200 pb-8"
        >
          <div>
            <p className="mb-3 font-['DM_Mono'] text-[10px] uppercase tracking-[0.34em] text-slate-400">
              Why builders love it
            </p>
            <h2 className="font-['DM_Serif_Display'] text-[42px] font-normal leading-tight text-slate-900">
              Everything in a{" "}
              <span className="italic text-slate-400">single view</span>
            </h2>
          </div>

          {/* Progress dots + counter */}
          <div className="flex items-center gap-3 pb-1">
            <span className="font-['DM_Mono'] text-[10.5px] tracking-[0.1em] text-slate-400">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(features.length).padStart(2, "0")}
            </span>
            <div className="flex gap-1">
              {features.map((f, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActive(i)}
                  animate={{
                    width: i === active ? 22 : 6,
                    background:
                      i === active ? features[active].accent : "#cbd5e1",
                  }}
                  transition={{ duration: 0.3 }}
                  className="h-1.5 rounded-full"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Split layout ── */}
        <div className="grid grid-cols-[1fr_1.2fr] gap-5 min-h-[520px]">
          {/* LEFT — stacked list */}
          <div className="flex flex-col justify-center gap-0.5">
            {features.map((f, i) => (
              <FeatureRow
                key={f.index}
                feature={f}
                isActive={active === i}
                onClick={() => setActive(i)}
                i={i}
              />
            ))}
          </div>

          {/* RIGHT — detail card */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_32px_rgba(0,0,0,0.07)]">
            {/* Watermark number */}
            <div
              className="pointer-events-none absolute -right-3 -top-4 select-none font-['DM_Serif_Display'] text-[160px] font-normal leading-none"
              style={{ color: `${features[active].accent}07` }}
            >
              {features[active].index}
            </div>

            {/* Accent top bar */}
            <motion.div
              animate={{ background: features[active].accent }}
              transition={{ duration: 0.5 }}
              className="absolute inset-x-0 top-0 h-[2.5px] rounded-t-2xl"
            />

            <AnimatePresence mode="wait">
              <DetailPanel key={active} feature={features[active]} />
            </AnimatePresence>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mt-14 flex items-center justify-between border-t border-slate-200 pt-8"
        >
          <div className="flex items-baseline gap-8">
            {[
              { v: "< 60s", l: "to first invoice" },
              { v: "0", l: "server calls" },
              { v: "∞", l: "always free" },
            ].map((s) => (
              <div key={s.l} className="flex items-baseline gap-1.5">
                <span className="font-['DM_Serif_Display'] text-[22px] italic text-slate-700">
                  {s.v}
                </span>
                <span className="font-['DM_Mono'] text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
                  {s.l}
                </span>
              </div>
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex gap-1.5">
            {[
              { dir: -1, d: "M8 5H2M4.5 7.5L2 5l2.5-2.5" },
              { dir: +1, d: "M2 5h6M5.5 2.5L8 5l-2.5 2.5" },
            ].map(({ dir, d }) => (
              <button
                key={dir}
                onClick={() =>
                  setActive(
                    (p) => (p + dir + features.length) % features.length,
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-600 shadow-sm"
              >
                <svg
                  viewBox="0 0 10 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-3 w-3"
                >
                  <path d={d} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
