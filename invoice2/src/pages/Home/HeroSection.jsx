import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function HeroSection() {
  const stats = [
    { label: "Instant", sub: "Live preview", value: "100%", valueColor: "text-emerald-500", bg: "bg-emerald-50/50 border-emerald-100" },
    { label: "Templates", sub: "Looks available", value: "3", valueColor: "text-indigo-500", bg: "bg-indigo-50/50 border-indigo-100" },
    { label: "Backend", sub: "All in browser", value: "0", valueColor: "text-rose-500", bg: "bg-rose-50/50 border-rose-100" },
  ];

  return (
    <section className="mx-auto max-w-6xl">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-10 p-8 lg:flex-row lg:items-center lg:justify-between">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl space-y-5"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.35em] text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />Invoice &amp; quotation builder
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl">
              Create professional <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">invoices</span> in minutes.
            </h1>
            <p className="text-[14.5px] leading-relaxed text-slate-500">
              Combine the simplicity of a fill-in sheet with real-time preview, multiple templates, and print-friendly output powered entirely on the client.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/invoices"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-[13px] font-semibold text-white shadow-md shadow-indigo-500/30 transition hover:bg-indigo-700 hover:-translate-y-0.5"
              >
                Launch builder
                <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3 w-3">
                  <path d="M2 5h6M5.5 2.5L8 5l-2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                to="/templates"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-[13px] font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
              >
                Browse templates
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 lg:min-w-[280px]"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className={`flex items-center justify-between rounded-2xl border px-5 py-4 ${stat.bg}`}
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
                  <p className="mt-0.5 text-[15px] font-semibold text-slate-800">{stat.sub}</p>
                </div>
                <p className={`text-3xl font-extrabold tabular-nums ${stat.valueColor}`}>{stat.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
