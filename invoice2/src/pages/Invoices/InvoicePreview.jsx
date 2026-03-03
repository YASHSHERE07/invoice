import Topbar from "../../layout/Topbar.jsx";
import SelectedInvoicePaper from "./SelectedInvoicePaper.jsx";

export default function InvoicePreview() {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8F9FB] shadow-sm">
      {/* ── Topbar strip ── */}
      <div className="shrink-0 border-b border-slate-200 bg-white px-4 py-2.5">
        <Topbar className="bg-transparent px-0" />
      </div>

      {/* ── Scroll area ── */}
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
        {/* Paper wrapper */}
        <div className="mx-auto w-full max-w-[760px]">
          {/* Label row above paper */}
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10.5px] font-medium text-slate-500 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live preview
              </span>
            </div>
            <span className="text-[10.5px] text-slate-400">
              A4 · 210 × 297 mm
            </span>
          </div>

          {/* Paper card */}
          <div
            className={[
              "relative overflow-hidden rounded-2xl",
              "border border-slate-200/80",
              "bg-white",
              "shadow-[0_4px_24px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)]",
              "ring-1 ring-slate-100",
            ].join(" ")}
          >
            {/* Top gradient accent */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />

            {/* Invoice content */}
            <div className="origin-top bg-white">
              <SelectedInvoicePaper />
            </div>

            {/* Bottom fade overlay */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white/60 to-transparent" />
          </div>

          {/* Footer hint */}
          <div className="mt-3 flex items-center justify-center gap-2 text-[10.5px] text-slate-400">
            <svg
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-3 w-3 shrink-0"
            >
              <path
                d="M2.5 3.5V1.5h7v2M2.5 8.5H1.5v-5h9v5h-1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="2.5" y="6.5" width="7" height="4" rx="0.5" />
            </svg>
            Printing uses a dedicated print view — consistent A4 output
            guaranteed.
          </div>
        </div>
      </div>
    </div>
  );
}
