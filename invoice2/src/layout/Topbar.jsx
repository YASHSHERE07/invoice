import { useLocation, useNavigate } from "react-router-dom";
import useSettingsStore from "../store/useSettingsStore.js";
import useInvoiceStore from "../store/useInvoiceStore.js";

const TEMPLATE_OPTIONS = [
  {
    value: "simple",
    label: "Simple",
    description: "Clean, bordered sections. Good for most invoices.",
  },
  {
    value: "dark",
    label: "Dark",
    description: "High-contrast dark theme with accent highlights.",
  },
  {
    value: "compact",
    label: "Compact",
    description: "Condensed layout, ideal for longer item lists.",
  },
];

export default function Topbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const docType = useSettingsStore((s) => s.app.docType);
  const template = useSettingsStore((s) => s.app.template);
  const setDocType = useSettingsStore((s) => s.setDocType);
  const setTemplate = useSettingsStore((s) => s.setTemplate);

  const resetInvoice = useInvoiceStore((s) => s.resetToDefaults);

  const currentTemplate =
    TEMPLATE_OPTIONS.find((o) => o.value === template) ?? TEMPLATE_OPTIONS[0];

  const onPrint = () => {
    const from = encodeURIComponent(location.pathname);
    navigate(`/print?from=${from}`);
  };

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5">
        <div className="px-10">
          <div className="text-sm font-semibold">Live Preview</div>
          <div className="text-xs text-slate-500">Fixed A4 frame</div>
        </div>
        {/* ── Doc type toggle ── */}
        <div className="hidden sm:flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-1">
          {["invoice", "quotation"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setDocType(type)}
              className={[
                "rounded-md px-3 py-1.5 text-xs font-medium tracking-tight transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 capitalize",
                docType === type
                  ? "bg-white text-slate-900 shadow-sm border border-slate-200"
                  : "text-slate-500 hover:text-slate-700",
              ].join(" ")}
            >
              {type}
            </button>
          ))}
        </div>

        {/* ── Divider ── */}
        <div className="hidden sm:block h-5 w-px bg-slate-200" />

        {/* ── Toggle Editor ── */}

        {/* ── New ── */}
        <button
          type="button"
          onClick={resetInvoice}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition-colors hover:bg-slate-50 hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-3 w-3"
          >
            <path d="M6 1v10M1 6h10" strokeLinecap="round" />
          </svg>
          New
        </button>

        {/* ── Print / PDF ── */}
        <button
          type="button"
          onClick={onPrint}
          className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
        >
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-3 w-3"
          >
            <path
              d="M2.5 3.5V1.5h7v2M2.5 8.5H1.5v-5h9v5h-1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="2.5" y="6.5" width="7" height="4" rx="0.5" />
          </svg>
          Print / PDF
        </button>

        {/* ── Spacer ── */}
        <div className="flex-1" />

        {/* ── Template dropdown ── */}
        <details className="relative">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
            <svg
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-3 w-3 text-slate-400"
            >
              <rect x="1" y="1" width="4" height="4" rx="0.75" />
              <rect x="7" y="1" width="4" height="4" rx="0.75" />
              <rect x="1" y="7" width="4" height="4" rx="0.75" />
              <rect x="7" y="7" width="4" height="4" rx="0.75" />
            </svg>
            {currentTemplate.label}
            <svg
              viewBox="0 0 8 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-2 w-2 text-slate-400"
            >
              <path
                d="M1 2.5l3 3 3-3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </summary>

          <div className="absolute right-0 top-full z-10 mt-1.5 min-w-[220px] rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-100/80 ring-1 ring-slate-100">
            <p className="mb-1 px-2 pt-0.5 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-slate-400">
              Templates
            </p>

            {TEMPLATE_OPTIONS.map((option) => {
              const active = template === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTemplate(option.value)}
                  className={[
                    "flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left transition-all duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    active
                      ? "border-indigo-100 bg-indigo-50"
                      : "border-transparent hover:bg-slate-50",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                      active ? "bg-indigo-500" : "bg-slate-300",
                    ].join(" ")}
                  />
                  <div>
                    <div
                      className={[
                        "text-[12px] font-medium leading-tight tracking-tight",
                        active ? "text-indigo-700" : "text-slate-800",
                      ].join(" ")}
                    >
                      {option.label}
                    </div>
                    <p className="mt-0.5 text-[10px] leading-snug text-slate-400">
                      {option.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </details>
      </div>
    </header>
  );
}
