import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import useSettingsStore from "../../store/useSettingsStore.js";
import { currencyOptions } from "../../store/useSettingsStore.js";
import useInvoiceStore from "../../store/useInvoiceStore.js";

/* ── Google Fonts ── */
if (typeof document !== "undefined" && !document.getElementById("feat-fonts")) {
  const l = document.createElement("link");
  l.id = "feat-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap";
  document.head.appendChild(l);
}

/* ── Gear icon ── */
function GearIcon({ className }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M8 1.5v1M8 13.5v1M1.5 8h-1M14.5 8h1M3.05 3.05l.7.7M12.25 12.25l.7.7M12.25 3.75l-.7.7M3.75 12.25l-.7.7" />
      <path d="M6.3 2.3A6 6 0 0 1 9.7 2.3L10.2 4a4.1 4.1 0 0 1 1.2.7l1.7-.5a6 6 0 0 1 1.7 2.95l-1.4 1a4 4 0 0 1 0 1.4l1.4 1A6 6 0 0 1 13.1 13.1l-1.7-.5a4.1 4.1 0 0 1-1.2.7l-.5 1.7a6 6 0 0 1-3.4 0L5.8 13.3a4.1 4.1 0 0 1-1.2-.7l-1.7.5A6 6 0 0 1 1.2 10.1l1.4-1a4 4 0 0 1 0-1.4l-1.4-1A6 6 0 0 1 2.9 3.75l1.7.5a4.1 4.1 0 0 1 1.2-.7z" />
      <circle cx="8" cy="8" r="2" />
    </svg>
  );
}

/* ── Section card wrapper ── */
function Card({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ── Card header ── */
function CardHeader({ icon, label, accent }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-3.5">
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-lg ${accent}`}
      >
        {icon}
      </span>
      <span className="font-['DM_Sans'] text-[13.5px] font-semibold tracking-tight text-slate-800">
        {label}
      </span>
    </div>
  );
}

export default function SettingsPage() {
  useEffect(() => {
    document.title = "Settings • Invoice Generator";
  }, []);

  const currency = useSettingsStore((s) => s.app.currency);
  const setCurrency = useSettingsStore((s) => s.setCurrency);
  const rounding = useInvoiceStore((s) => s.totals.rounding);
  const setRounding = useInvoiceStore((s) => s.setRounding);

  // Track if the user has changed any setting this session
  const [changed, setChanged] = useState(false);

  function handleCurrencyChange(e) {
    setCurrency(e.target.value);
    setChanged(true);
  }
  function handleRoundingChange(val) {
    setRounding(val);
    setChanged(true);
  }

  return (
    <div
      className="min-h-full bg-[#F8F9FB]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      {/* Subtle dot grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl px-4 py-10">
        {/* ── Page header ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex items-center gap-4"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm border border-slate-200 text-slate-500"
          >
            <GearIcon className="h-5 w-5" />
          </motion.div>
          <div>
            <h1 className="font-['DM_Serif_Display'] text-[28px] italic leading-tight text-slate-900">
              Settings
            </h1>
            <p className="font-['DM_Mono'] text-[10.5px] uppercase tracking-[0.18em] text-slate-400">
              Session-only · not persisted
            </p>
          </div>
        </motion.div>
        {/* ── Launch builder CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 mb-5 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
        >
          {/* Top accent */}
          <div className="absolute inset-x-0 top-0 h-[2.5px] rounded-t-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

          {/* Soft background glow */}
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.05) 0%, transparent 70%)",
            }}
          />

          <div className="relative flex items-start justify-between gap-6">
            <div className="flex-1">
              <p className="font-['DM_Mono'] text-[9.5px] uppercase tracking-[0.24em] text-indigo-400">
                Ready to invoice?
              </p>
              <h2 className="mt-1.5 font-['DM_Serif_Display'] text-[24px] italic leading-tight text-slate-900">
                Launch the builder
              </h2>
              <p className="mt-1.5 text-[12.5px] font-light leading-relaxed text-slate-500">
                Continue editing your documents or print your latest layout.
              </p>

              {/* ⬇ Note about settings */}
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2.5">
                <span className="mt-0.5 text-[13px]">💡</span>
                <p className="text-[11.5px] leading-relaxed text-amber-700">
                  <span className="font-semibold">
                    Make your changes here first,
                  </span>{" "}
                  then launch the builder — settings take effect on the invoice
                  immediately.
                </p>
              </div>
            </div>

            {/* CTA button */}
            <div className="flex shrink-0 flex-col mb-10 items-end justify-between self-stretch">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-400 border border-indigo-100">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4"
                >
                  <rect x="2" y="2" width="12" height="12" rx="2.5" />
                  <path d="M5 8h6M8 5v6" strokeLinecap="round" />
                </svg>
              </div>
              <motion.div
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/invoices"
                  className="group inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-['DM_Mono'] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white shadow-md shadow-indigo-200 transition-all"
                  style={{
                    background:
                      "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  }}
                >
                  Launch builder
                  <motion.svg
                    viewBox="0 0 10 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-2.5 w-2.5"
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
              </motion.div>
            </div>
          </div>
        </motion.div>
        {/* ── Changed banner ── */}
        <AnimatePresence>
          {changed && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 shadow-sm"
            >
              {/* Pulse dot */}
              <span className="relative flex h-2 w-2 shrink-0">
                <motion.span
                  animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="absolute inline-flex h-full w-full rounded-full bg-amber-400"
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
              </span>
              <p className="flex-1 text-[12px] font-medium leading-snug text-amber-800">
                Settings changed.{" "}
                <span className="font-semibold">
                  Head to the builder to see your updates take effect.
                </span>
              </p>
              <Link
                to="/invoices"
                className="shrink-0 rounded-lg bg-amber-500 px-3 py-1.5 font-['DM_Mono'] text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition hover:bg-amber-600"
              >
                Go now →
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-3">
          {/* ── Currency card ── */}
          <Card>
            <CardHeader
              label="Currency"
              accent="bg-emerald-50 text-emerald-500"
              icon={
                <svg
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="h-3.5 w-3.5"
                >
                  <circle cx="7" cy="7" r="5.5" />
                  <path d="M7 4v6M5.5 5.5h2a1 1 0 0 1 0 2H6a1 1 0 0 0 0 2h2.5" />
                </svg>
              }
            />
            <div className="px-5 py-5 space-y-4">
              {/* Current value display */}
              <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-['DM_Mono'] text-[9.5px] uppercase tracking-[0.18em] text-slate-400">
                    Active currency
                  </p>
                  <p className="mt-0.5 text-[16px] font-semibold text-slate-800">
                    {currency.symbol}{" "}
                    <span className="text-slate-400 font-normal text-[13px]">
                      {currency.code}
                    </span>
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  key={currency.code}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 text-[18px]"
                >
                  💱
                </motion.div>
              </div>

              {/* Select */}
              <div>
                <label
                  className="mb-1.5 block font-['DM_Mono'] text-[10px] uppercase tracking-[0.16em] text-slate-400"
                  htmlFor="currency"
                >
                  Change currency
                </label>
                <select
                  id="currency"
                  value={currency.code}
                  onChange={handleCurrencyChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[13px] font-medium text-slate-800 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/20"
                >
                  {currencyOptions.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.code} — {opt.label} ({opt.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-3 w-3 shrink-0"
                >
                  <circle cx="6" cy="6" r="4.5" />
                  <path d="M6 5.5v3M6 4h.01" strokeLinecap="round" />
                </svg>
                Only INR is enabled by default. Other currencies are for display
                only.
              </p>
            </div>
          </Card>

          {/* ── Rounding card ── */}
          <Card>
            <CardHeader
              label="Rounding"
              accent="bg-violet-50 text-violet-500"
              icon={
                <svg
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="h-3.5 w-3.5"
                >
                  <path d="M2 4h10M2 7h7M2 10h9" />
                  <path d="M10 9l2 1.5-2 1.5" />
                </svg>
              }
            />
            <div className="px-5 py-5 space-y-3">
              <p className="font-['DM_Mono'] text-[10px] uppercase tracking-[0.16em] text-slate-400">
                Rounding strategy
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    value: "nearest-rupee",
                    label: "Nearest Currency Unit",
                    desc: 'Adds a "Round off" line if needed',
                    emoji: "🔢",
                  },
                  {
                    value: "two-decimal",
                    label: "Two decimals",
                    desc: "Preserves exact decimal amounts",
                    emoji: "🎯",
                  },
                ].map((opt) => {
                  const isSelected = rounding === opt.value;
                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      onClick={() => handleRoundingChange(opt.value)}
                      whileTap={{ scale: 0.97 }}
                      className={[
                        "relative rounded-xl border px-4 py-3.5 text-left transition-all duration-150",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                        isSelected
                          ? "border-indigo-200 bg-indigo-50 shadow-sm"
                          : "border-slate-200 bg-white hover:bg-slate-50",
                      ].join(" ")}
                    >
                      <span className="mb-2 block text-[18px]">
                        {opt.emoji}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <motion.span
                          animate={{
                            background: isSelected ? "#6366f1" : "#cbd5e1",
                          }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                        <span
                          className={`text-[12px] font-semibold ${isSelected ? "text-indigo-700" : "text-slate-700"}`}
                        >
                          {opt.label}
                        </span>
                      </div>
                      <p className="mt-1 text-[10.5px] leading-snug text-slate-400">
                        {opt.desc}
                      </p>
                      {isSelected && (
                        <motion.div
                          layoutId="roundingActive"
                          className="absolute inset-0 rounded-xl border-2 border-indigo-300"
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 24,
                          }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* ── Session info banner ── */}
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
            <svg
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300"
            >
              <circle cx="7" cy="7" r="5.5" />
              <path d="M7 6.5v3M7 5h.01" />
            </svg>
            <p className="text-[11.5px] leading-relaxed text-slate-400">
              These settings apply to the{" "}
              <span className="font-medium text-slate-600">
                current session only
              </span>{" "}
              and reset on refresh. No data is stored or sent anywhere.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
