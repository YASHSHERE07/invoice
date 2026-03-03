import React from "react";
import { useEffect, useRef } from "react";
import useSettingsStore from "../../store/useSettingsStore.js";
import InvoiceForm from "./InvoiceForm.jsx";

const panels = [
  {
    id: "document",
    label: "Document",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0">
        <rect x="2" y="1" width="10" height="14" rx="1.5" />
        <path d="M5 5h4M5 8h4M5 11h2" />
      </svg>
    ),
  },
  {
    id: "seller",
    label: "Seller",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0">
        <path d="M2 13c0-2.5 2-4 6-4s6 1.5 6 4" />
        <circle cx="8" cy="5.5" r="2.5" />
      </svg>
    ),
  },
  {
    id: "buyer",
    label: "Buyer",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0">
        <path d="M1 13c0-2 1.5-3.5 5-3.5M13 13c0-2-1.2-3.2-3.5-3.5" />
        <circle cx="6" cy="5" r="2.5" />
        <circle cx="11" cy="5.5" r="2" />
      </svg>
    ),
  },
  {
    id: "items",
    label: "Items",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0">
        <rect x="1.5" y="1.5" width="5" height="5" rx="1" />
        <rect x="9.5" y="1.5" width="5" height="5" rx="1" />
        <rect x="1.5" y="9.5" width="5" height="5" rx="1" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      </svg>
    ),
  },
  {
    id: "totals",
    label: "Totals",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0">
        <path d="M3 4h10M3 8h6M3 12h8" />
        <path d="M11 10l2 2-2 2" />
      </svg>
    ),
  },
  {
    id: "payment",
    label: "Payment",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0">
        <rect x="1" y="3.5" width="14" height="9" rx="1.5" />
        <path d="M1 6.5h14" />
      </svg>
    ),
  },
  {
    id: "branding",
    label: "Branding",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0">
        <circle cx="8" cy="8" r="6" />
        <circle cx="8" cy="8" r="2.5" />
        <path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14" />
      </svg>
    ),
  },
];

export default function CreateInvoiceSheet() {
  const drawerOpen     = useSettingsStore((s) => s.ui.drawerOpen);
  const activePanel    = useSettingsStore((s) => s.ui.activePanel);
  const setActivePanel = useSettingsStore((s) => s.setActivePanel);
  const toggleDrawer   = useSettingsStore((s) => s.toggleDrawer);
  const firstFocusRef  = useRef(null);

  useEffect(() => {
    if (drawerOpen) setTimeout(() => firstFocusRef.current?.focus?.(), 0);
  }, [drawerOpen]);

  useEffect(() => {
    const onKeyDown = (e) => { if (!drawerOpen) return; if (e.key === "Escape") toggleDrawer(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, toggleDrawer]);

  const activeIndex = panels.findIndex((p) => p.id === activePanel);
  const activeLabel = panels[activeIndex]?.label ?? "";
  const activeIcon  = panels[activeIndex]?.icon;

  return (
    <>
      {/* Mobile backdrop */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/20 backdrop-blur-sm lg:hidden"
          onClick={toggleDrawer}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={[
          "fixed top-0 left-0 z-40 flex h-screen w-90 flex-col",
          "bg-white border-r border-slate-200",
          "shadow-[4px_0_32px_rgba(0,0,0,0.07)]",
          "transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          "lg:static lg:h-auto lg:z-auto lg:shadow-none",
          drawerOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          !drawerOpen ? "lg:opacity-60" : "",
        ].join(" ")}
      >
        {/* ── Header ── */}
    
        {/* ── Nav ── */}
        <nav className="shrink-0 border-b border-slate-200 px-2.5 py-3 mt-3">
          <p className="mb-1.5 px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-slate-400">
            Sections
          </p>
          <div className="flex flex-col gap-0.5">
            {panels.map((p) => {
              const active = activePanel === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePanel(p.id)}
                  className={[
                    "flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-[13px] font-[450] tracking-tight transition-all duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    active
                      ? "border-indigo-100 bg-indigo-50 font-medium text-indigo-700"
                      : "border-transparent bg-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-800",
                  ].join(" ")}
                >
                  <span className={active ? "text-indigo-500" : "text-slate-400"}>{p.icon}</span>
                  <span>{p.label}</span>
                  {active && (
                    <span className="ml-auto shrink-0">
                      <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-2.5 w-2.5 text-indigo-400">
                        <path d="M2 1.5l3 2.5-3 2.5" />
                      </svg>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* ══════════════════════════════════════════
            ── FORM BODY — restyled ──
        ══════════════════════════════════════════ */}
        <div className="min-h-0 flex-1 overflow-y-auto bg-[#F8F9FB] scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">

          {/* Section title row */}
          <div className="flex items-center gap-2 px-4 pt-5 pb-3">
            <span className="text-slate-300">{activeIcon}</span>
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-slate-400">
              {activeLabel}
            </h3>
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-[10px] font-medium tabular-nums text-slate-300">
              {activeIndex + 1}/{panels.length}
            </span>
          </div>

          {/* Form card */}
          <div className="mx-4 mb-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)]">

            {/* Card inner top accent line */}
            <div className="h-px w-full bg-gradient-to-r from-indigo-100 via-slate-100 to-transparent" />

            {/* Form fields */}
            <div className="px-4 py-4">
              <InvoiceForm activePanel={activePanel} />
            </div>
          </div>

          {/* Prev / Next */}
          <div className="mx-4 mb-5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => { if (activeIndex > 0) setActivePanel(panels[activeIndex - 1].id); }}
              disabled={activeIndex === 0}
              className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-500 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-2.5 w-2.5">
                <path d="M5 1.5L2 4l3 2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Prev
            </button>

            {/* Step dots */}
            <div className="flex items-center gap-1">
              {panels.map((p) => {
                const active = activePanel === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePanel(p.id)}
                    title={p.label}
                    className={[
                      "h-1.5 rounded-full border-none p-0 cursor-pointer transition-all duration-200",
                      active ? "w-4 bg-indigo-400" : "w-1.5 bg-slate-300 hover:bg-slate-400",
                    ].join(" ")}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => { if (activeIndex < panels.length - 1) setActivePanel(panels[activeIndex + 1].id); }}
              disabled={activeIndex === panels.length - 1}
              className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-500 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Next
              <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-2.5 w-2.5">
                <path d="M3 1.5L6 4 3 6.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

        </div>
        {/* ══════════════════════════════════════════ */}

        {/* ── Footer ── */}
        <div className="shrink-0 flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2.5">
          <p className="text-[11px] text-slate-300">
            Press{" "}
            <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[10px] text-slate-500 shadow-sm">
              Esc
            </kbd>{" "}
            to close
          </p>
          <div className="flex items-center gap-1">
            {panels.map((p) => {
              const active = activePanel === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePanel(p.id)}
                  title={p.label}
                  className={[
                    "h-1.5 rounded-full border-none p-0 cursor-pointer transition-all duration-200",
                    active ? "w-4 bg-indigo-500" : "w-1.5 bg-slate-300 hover:bg-slate-400",
                  ].join(" ")}
                />
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}