import React, { useState } from "react";
import { motion } from "framer-motion";

/* ─── Icons ─────────────────────────────────────── */
const SidebarIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="h-5 w-5"
  >
    <rect x="2" y="2" width="16" height="16" rx="3" />
    <path d="M7 2v16" />
  </svg>
);
const TopbarIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="h-5 w-5"
  >
    <rect x="2" y="2" width="16" height="16" rx="3" />
    <path d="M2 8h16" />
    <circle cx="5.5" cy="5" r="1" fill="currentColor" stroke="none" />
    <circle cx="8.5" cy="5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const ItemsIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="h-5 w-5"
  >
    <path d="M3 5h14M3 10h10M3 15h12" strokeLinecap="round" />
  </svg>
);
const PreviewIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="h-5 w-5"
  >
    <rect x="4" y="2" width="12" height="16" rx="2" />
    <path d="M7 6h6M7 9.5h6M7 13h3" strokeLinecap="round" />
  </svg>
);
const TemplatesIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="h-5 w-5"
  >
    <rect x="2" y="2" width="7" height="7" rx="1.5" />
    <rect x="11" y="2" width="7" height="7" rx="1.5" />
    <rect x="2" y="11" width="7" height="7" rx="1.5" />
    <rect x="11" y="11" width="7" height="7" rx="1.5" />
  </svg>
);
const TotalsIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="h-5 w-5"
  >
    <path d="M3 5h14M3 10h9M3 15h11" strokeLinecap="round" />
    <path
      d="M14 12.5l2.5 2-2.5 2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ─── Shared hover bottom line ───────────────────── */
function HoverLine({ color, hovered }) {
  return (
    <motion.div
      className={`absolute inset-x-0 bottom-0 h-[3px] rounded-b-2xl ${color}`}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: hovered ? 1 : 0 }}
      style={{ originX: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

/* ─── Chip ───────────────────────────────────────── */
function Chip({ label, className }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${className}`}
    >
      {label}
    </span>
  );
}

/* ══════════════════════════════════════════════════
   SALMON — Sidebar  (col-span-1 row-span-3)
══════════════════════════════════════════════════ */
function TileSalmon() {
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState("Items");
  const [activeCurrency, setActiveCurrency] = useState("INR");

  const panels = [
    { id: "Document", icon: "📄" },
    { id: "Seller", icon: "🏢" },
    { id: "Buyer", icon: "👤" },
    { id: "Items", icon: "📦" },
    { id: "Totals", icon: "🧮" },
    { id: "Payment", icon: "💳" },
    { id: "Branding", icon: "🎨" },
  ];

  const currencies = [
    {
      sym: "₹",
      code: "INR",
      name: "Rupee",
      color: "#f97316",
      bg: "bg-orange-50",
      border: "border-orange-100",
      text: "text-orange-600",
    },
    {
      sym: "$",
      code: "USD",
      name: "Dollar",
      color: "#16a34a",
      bg: "bg-green-50",
      border: "border-green-100",
      text: "text-green-600",
    },
    {
      sym: "€",
      code: "EUR",
      name: "Euro",
      color: "#2563eb",
      bg: "bg-blue-50",
      border: "border-blue-100",
      text: "text-blue-600",
    },
    {
      sym: "£",
      code: "GBP",
      name: "Pound",
      color: "#7c3aed",
      bg: "bg-violet-50",
      border: "border-violet-100",
      text: "text-violet-600",
    },
  ];

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative col-span-1 row-span-3 overflow-hidden rounded-2xl border border-slate-200  p-5 shadow-xl flex flex-col gap-4"
    >
      {/* Glow */}
      <div className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-indigo-600/20 blur-3xl" />

      {/* Header */}
      <div className="relative flex items-center justify-between">
        <Chip label="Sidebar" className="bg-indigo-500/15 text-indigo-400" />
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
          <SidebarIcon />
        </span>
      </div>

      <div className="relative">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Editor
        </p>
        <h3 className="mt-1 text-[16px] font-bold leading-snug text-slate-700">
          7 modular panels
        </h3>
        <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400">
          Each section is isolated. Jump between panels without losing context.
        </p>
      </div>

      {/* Panel nav */}
      <div className="relative flex flex-col gap-1">
        {panels.map((p) => (
          <motion.button
            key={p.id}
            onClick={() => setActive(p.id)}
            whileHover={{ x: 2 }}
            className={[
              "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all duration-150",
              active === p.id
                ? "border-indigo-500/30 bg-indigo-500/15 text-neutral-700"
                : "border-transparent text-slate-500 hover:bg-white/5 hover:text-red-700",
            ].join(" ")}
          >
            <span className="text-[12px]">{p.icon}</span>
            <span className="text-[12.5px] font-medium">{p.id}</span>
            {active === p.id && (
              <motion.div
                layoutId="activePanel"
                className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-400"
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Divider */}
      <div className="relative h-px bg-white/[0.07]" />

      {/* Currency selector */}
      <div className="relative">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          💱 Live currency switch
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {currencies.map((c) => (
            <motion.button
              key={c.code}
              onClick={() => setActiveCurrency(c.code)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={[
                "flex items-center gap-2 rounded-xl border px-3 py-2 transition-all",
                activeCurrency === c.code
                  ? `${c.bg} ${c.border} shadow-sm`
                  : "border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06]",
              ].join(" ")}
            >
              <span
                className="text-[15px] font-bold"
                style={{ color: c.color, fontFamily: "monospace" }}
              >
                {c.sym}
              </span>
              <div>
                <div
                  className={`text-[11px] font-bold ${activeCurrency === c.code ? c.text : "text-slate-400"}`}
                >
                  {c.code}
                </div>
                <div className="text-[9px] text-slate-500">{c.name}</div>
              </div>
            </motion.button>
          ))}
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
          Switching currency updates every total, tax, and amount in the preview{" "}
          <span className="text-indigo-400 font-medium">instantly</span>.
        </p>
      </div>

      <HoverLine color="bg-indigo-500" hovered={hovered} />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════
   BROCCOLI — Topbar  (col-span-2 row-span-1)
══════════════════════════════════════════════════ */
function TileBroccoli() {
  const [hovered, setHovered] = useState(false);
  const [docType, setDocType] = useState("Invoice");
  const [template, setTemplate] = useState("Simple");

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative col-span-2 row-span-1 overflow-hidden rounded-2xl border border-lime-200 bg-gradient-to-br from-[#f7fee7] via-white to-white p-5 shadow-sm flex flex-col gap-4"
    >
      <div className="flex items-start justify-between">
        <div>
          <Chip label="Topbar" className="bg-lime-100 text-lime-700" />
          <h3 className="mt-2 text-[15px] font-bold tracking-tight text-slate-900">
            Controls &amp; output
          </h3>
          <p className="mt-1 text-[12px] text-slate-500 leading-relaxed">
            Doc type toggle, template picker, reset &amp; Print/PDF — all in one
            persistent bar.
          </p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime-100 text-lime-700">
          <TopbarIcon />
        </span>
      </div>

      {/* Live topbar replica */}
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-md">
        {/* Doc toggle */}
        <div className="flex gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
          {["Invoice", "Quotation"].map((t) => (
            <button
              key={t}
              onClick={() => setDocType(t)}
              className={[
                "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all",
                docType === t
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-400 hover:text-slate-600",
              ].join(" ")}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="h-4 w-px bg-slate-200" />

        {/* Template */}
        <div className="flex gap-1">
          {["Simple", "Dark", "Compact"].map((tp) => (
            <button
              key={tp}
              onClick={() => setTemplate(tp)}
              className={[
                "rounded-lg border px-2 py-0.5 text-[10px] font-semibold transition-all",
                template === tp
                  ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                  : "border-slate-200 bg-slate-50 text-slate-400 hover:text-slate-600",
              ].join(" ")}
            >
              {tp}
            </button>
          ))}
        </div>

        <div className="ml-auto flex gap-1.5">
          <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-500 shadow-sm">
            New
          </div>
          <div className="rounded-lg bg-slate-900 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
            Print / PDF
          </div>
        </div>
      </div>

      <HoverLine color="bg-lime-500" hovered={hovered} />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════
   TAMAGO — Items  (col-span-1 row-span-1)
══════════════════════════════════════════════════ */
function TileTamago() {
  const [hovered, setHovered] = useState(false);
  const [items] = useState([
    { name: "Brand Design", qty: 1, rate: 4800, gst: 18 }
  ]);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative col-span-1 row-span-1 overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <Chip label="Items" className="bg-amber-100 text-amber-700" />
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          <ItemsIcon />
        </span>
      </div>

      <div>
        <h3 className="text-[15px] font-bold tracking-tight text-slate-900">
          Line items
        </h3>
        <p className="mt-0.5 text-[11.5px] text-slate-500">
          `addItem` / `updateItem` fire `recomputeTotals` on every keystroke.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        {items.map((it) => (
          <div
            key={it.name}
            className="flex items-center justify-between rounded-xl border border-amber-100 bg-white px-3 py-2 shadow-sm"
          >
            <div>
              <div className="text-[12px] font-semibold text-slate-700">
                {it.name}
              </div>
              <div className="text-[10px] text-slate-400">
                GST {it.gst}% · qty {it.qty}
              </div>
            </div>
            <span
              className="text-[13px] font-bold text-amber-700"
              style={{ fontFamily: "monospace" }}
            >
              ₹{(it.qty * it.rate).toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>

      <HoverLine color="bg-amber-400" hovered={hovered} />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════
   PORK — Live A4 preview  (col-span-2 row-span-2)
══════════════════════════════════════════════════ */
function TilePork() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative col-span-2 row-span-2 overflow-hidden rounded-2xl border border-slate-200  p-5 shadow-xl flex flex-col gap-4"
    >
      {/* Glow */}
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />

      <div className="relative flex items-start justify-between">
        <div>
          <Chip label="Preview" className="bg-violet-500/15 text-violet-400" />
          <h3 className="mt-2 text-[16px] font-bold leading-tight text-slate-600">
            Live A4 canvas
          </h3>
          <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400 max-w-xs">
            Every edit in any panel — seller info, line items, tax settings —
            reflects in the fixed A4 frame in real time. No refresh, no delay.
          </p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
          <PreviewIcon />
        </span>
      </div>

      {/* A4 paper mockup */}
      <div className="relative flex flex-1 items-center justify-center">
        <motion.div
          animate={{ y: hovered ? -6 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[220px] overflow-hidden rounded-xl border border-white/10 bg-white shadow-[0_16px_48px_rgba(0,0,0,0.5)]"
        >
          {/* Top accent bar */}
          <div className="h-[3px] bg-gradient-to-r from-violet-500 via-indigo-400 to-violet-300" />

          <div className="p-4 space-y-3">
            {/* Header row */}
            <div className="flex items-start justify-between">
              <div className="space-y-1.5">
                <div className="h-2 w-16 rounded-full bg-violet-200" />
                <div className="h-1.5 w-10 rounded-full bg-slate-200" />
              </div>
              <div className="text-right space-y-1">
                <div className="h-1.5 w-14 rounded-full bg-slate-100 ml-auto" />
                <div className="h-1.5 w-10 rounded-full bg-slate-100 ml-auto" />
              </div>
            </div>

            <div className="h-px bg-slate-100" />

            {/* Items rows */}
            {[
              [100, 50],
              [85, 44],
              [95, 48],
            ].map(([w, aw], i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <div
                  className="h-1.5 rounded-full bg-slate-100 flex-1"
                  style={{ maxWidth: `${w}%` }}
                />
                <div className="h-1.5 w-8 rounded-full bg-slate-100 shrink-0" />
              </div>
            ))}

            <div className="h-px bg-slate-100" />

            {/* Total row */}
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-12 rounded-full bg-slate-200" />
              <div className="h-5 w-20 rounded-lg bg-violet-600 flex items-center justify-center">
                <div className="h-1.5 w-12 rounded-full bg-white/50" />
              </div>
            </div>
          </div>

          {/* Live pill */}
          <div className="absolute right-2 top-6 flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5">
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
            />
            <span className="text-[9px] font-bold text-emerald-600">LIVE</span>
          </div>
        </motion.div>

        {/* Floating stat cards */}
        <motion.div
          animate={{ x: hovered ? -4 : 0, y: hovered ? 4 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute -bottom-1 -left-1 rounded-xl border border-white/10 bg-[#1e293b] px-3 py-2 shadow-lg"
        >
          <div className="text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-500">
            Total Due
          </div>
          <div
            className="text-[14px] font-bold text-white"
            style={{ fontFamily: "monospace" }}
          >
            ₹12,744
          </div>
        </motion.div>
      </div>

      <HoverLine color="bg-violet-500" hovered={hovered} />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════
   EDAMAME — Templates  (col-span-1 row-span-2)
══════════════════════════════════════════════════ */
function TileEdamame() {
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState("Simple");

  const templates = [
    { name: "Simple", desc: "Clean borders, A4-safe", dot: "bg-emerald-400" },
    { name: "Dark", desc: "High contrast, print-ready", dot: "bg-slate-800" },
    {
      name: "Compact",
      desc: "Dense rows, fits more items",
      dot: "bg-teal-500",
    },
  ];

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative col-span-1 row-span-2 overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-white p-5 shadow-sm flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <Chip label="Templates" className="bg-emerald-100 text-emerald-700" />
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <TemplatesIcon />
        </span>
      </div>

      <div>
        <h3 className="text-[15px] font-bold tracking-tight text-slate-900">
          3 layouts
        </h3>
        <p className="mt-1 text-[12px] leading-relaxed text-slate-500">
          Switch between Simple, Dark, and Compact without losing any form data.
        </p>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        {templates.map((t) => (
          <motion.button
            key={t.name}
            onClick={() => setSelected(t.name)}
            whileTap={{ scale: 0.98 }}
            className={[
              "flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all",
              selected === t.name
                ? "border-emerald-200 bg-emerald-50 shadow-sm"
                : "border-slate-100 bg-white hover:bg-slate-50",
            ].join(" ")}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full flex-shrink-0 ${selected === t.name ? t.dot : "bg-slate-200"}`}
            />
            <div className="min-w-0">
              <div
                className={`text-[13px] font-bold ${selected === t.name ? "text-emerald-700" : "text-slate-700"}`}
              >
                {t.name}
              </div>
              <div className="text-[10.5px] text-slate-400 leading-tight mt-0.5">
                {t.desc}
              </div>
            </div>
            {selected === t.name && (
              <span className="ml-auto text-[10px] font-bold text-emerald-600 uppercase tracking-wide">
                Active
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2.5">
        <p className="text-[11px] text-emerald-700 leading-relaxed">
          <span className="font-bold">Tip:</span> The template only changes
          visual style — your data stays intact when switching.
        </p>
      </div>

      <HoverLine color="bg-emerald-500" hovered={hovered} />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════
   TOMATO — Totals  (col-span-4 row-span-1)
══════════════════════════════════════════════════ */
function TileTomato() {
  const [hovered, setHovered] = useState(false);

  const breakdown = [
    {
      label: "Subtotal",
      val: "₹10,800",
      color: "text-slate-800",
      bg: "bg-slate-50",
      border: "border-slate-200",
    },
    {
      label: "Discount",
      val: "−₹500",
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-100",
    },
    {
      label: "Taxable",
      val: "₹10,300",
      color: "text-slate-800",
      bg: "bg-slate-50",
      border: "border-slate-200",
    },
    {
      label: "CGST 9%",
      val: "₹927",
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-100",
    },
    {
      label: "SGST 9%",
      val: "₹927",
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-100",
    },
    {
      label: "Round Off",
      val: "+₹0.00",
      color: "text-slate-400",
      bg: "bg-slate-50",
      border: "border-slate-200",
    },
  ];

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className=" col-span-4 row-span-1 flex items-center justify-center overflow-hidden rounded-2xl  bg-gradient-to-br from-rose-50 via-white to-white p-5 shadow-sm"
    >
      <div className="flex items-center gap-8">
        {/* Left — label block */}
        <div className="shrink-0 flex flex-col justify-center gap-1 min-w-[140px]">
          <Chip label="Totals" className="bg-rose-100 text-rose-700 w-fit" />
          <h3 className="mt-2 text-[16px] font-bold tracking-tight text-slate-900">
            Tax &amp; totals
          </h3>
          <p className="text-[11.5px] text-slate-500 leading-relaxed">
            GST, discounts, extras &amp; rounding computed live 
            .
          </p>
        </div>

        <div className="h-auto w-px self-stretch bg-rose-100 shrink-0" />

        {/* Middle — breakdown cards */}
        <div className="flex flex-1 gap-2 items-center">
          {breakdown.map((r) => (
            <div
              key={r.label}
              className={`flex flex-1 flex-col items-center gap-1 rounded-xl border ${r.border} ${r.bg} px-2 py-2.5 text-center`}
            >
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {r.label}
              </span>
              <span
                className={`text-[13px] font-bold ${r.color}`}
                style={{ fontFamily: "monospace" }}
              >
                {r.val}
              </span>
            </div>
          ))}
        </div>

        <div className="h-auto w-px self-stretch bg-rose-100 shrink-0" />

        {/* Right — grand total */}
        <motion.div
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 flex flex-col items-end justify-center rounded-2xl bg-gradient-to-br from-rose-600 to-rose-500 px-5 py-3 shadow-lg shadow-rose-200"
        >
          <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-rose-200">
            Grand Total
          </span>
          <span
            className="text-[22px] font-extrabold leading-tight text-white"
            style={{ fontFamily: "monospace" }}
          >
            ₹12,154
          </span>
          <div className="mt-1.5 flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="h-1 w-1 rounded-full bg-white"
            />
            <span className="text-[9px] font-semibold text-white/80">
              Updated live
            </span>
          </div>
        </motion.div>
      </div>

      <HoverLine color="bg-rose-500" hovered={hovered} />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════
   BENTO — same grid config
══════════════════════════════════════════════════ */


function Bento() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative col-span-4 row-span-1 overflow-hidden rounded-2xl border border-slate-200 bg-[#0f172a] px-8 py-5 shadow-xl flex items-center gap-8 max-w-7xl mx-auto mb-6"
      >
        {/* Ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-40 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-violet-600/15 blur-2xl" />

        {/* Left — label + title */}
        <div className="relative flex flex-col gap-2 flex-1">
          <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] bg-indigo-500/15 text-indigo-400 w-fit">
            Architecture
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
            How the invoice page works
          </h2>
          <p className="text-[12.5px] text-slate-400 leading-relaxed">
            A compact map of every module powering the workflow.
          </p>
        </div>

        {/* Divider */}
        <div className="h-12 w-px bg-white/[0.07] shrink-0" />

        {/* Right — module count pills */}
        <div className="relative flex items-center gap-2 shrink-0">
          {[
            { label: "6 Tiles", color: "bg-indigo-500/15 text-indigo-400" },
            {
              label: "Live Preview",
              color: "bg-violet-500/15 text-violet-400",
            },
            {
              label: "GST-ready",
              color: "bg-emerald-500/15 text-emerald-400",
            },
          ].map((chip) => (
            <span
              key={chip.label}
              className={`inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.13em] ${chip.color}`}
            >
              {chip.label}
            </span>
          ))}
        </div>

        {/* Pulse dot */}
        <div className="relative flex items-center gap-1.5 shrink-0">
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-2 w-2 rounded-full bg-emerald-500"
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Live
          </span>
        </div>
      </motion.div>
      <div className="flex h-230 max-w-7xl mx-auto items-center justify-center">
        <div className="grid h-full w-full gap-3 bg-slate-100 p-3 grid-cols-4 grid-rows-4 rounded-2xl shadow-lg">
          <TileSalmon />
          <TileBroccoli />
          <TileTamago />
          <TilePork />
          <TileEdamame />
          <TileTomato />
        </div>
      </div>
    </div>
  );
}

export default Bento;
