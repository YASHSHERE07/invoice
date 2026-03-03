import { Link } from "react-router-dom";

export default function ReadyBanner() {
  return (
    <section className="mx-auto mt-16 max-w-6xl space-y-6 rounded-3xl border border-slate-200 bg-white/90 p-8 text-center shadow-lg shadow-slate-900/10">
      <h2 className="text-2xl font-bold text-slate-900">Ready to build your first invoice?</h2>
      <p className="text-sm text-slate-600">
        Jump into the builder, pick a template, and start editing. Everything you need to deliver polished invoices lives in one tab.
      </p>
      <Link
        to="/invoices"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-900/60 transition hover:-translate-y-0.5"
      >
        Start for free
      </Link>
    </section>
  );
}
