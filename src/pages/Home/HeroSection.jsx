import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-900/10 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-3xl space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
          Invoice &amp; quotation builder
        </p>
        <h1 className="text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Create professional invoices in minutes.
        </h1>
        <p className="text-base text-slate-600 sm:text-lg">
          Combine the simplicity of a fill-in sheet with real-time preview, multiple templates, and print-friendly output
          powered entirely on the client.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/invoices"
            className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/40 transition hover:-translate-y-0.5"
          >
            Launch builder
          </Link>
          <Link
            to="/templates"
            className="rounded-full border border-slate-300 px-6 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-700 hover:border-slate-500"
          >
            Browse templates
          </Link>
        </div>
      </div>
      <div className="space-y-3 text-sm sm:text-base">
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-500">Instant</p>
            <p className="text-2xl font-semibold text-slate-900">Live preview</p>
          </div>
          <p className="text-3xl font-bold text-emerald-500">100%</p>
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-indigo-500">Templates</p>
            <p className="text-2xl font-semibold text-slate-900">3 looks</p>
          </div>
          <p className="text-3xl font-bold text-indigo-500">simple • dark • compact</p>
        </div>
      </div>
    </section>
  );
}
