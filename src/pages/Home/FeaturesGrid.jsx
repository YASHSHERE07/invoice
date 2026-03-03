import { features } from "./data.js";

export default function FeaturesGrid() {
  return (
    <section id="features" className="mx-auto mt-16 max-w-6xl space-y-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-900/10">
      <div className="flex flex-col gap-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-slate-400">Why builders love it</p>
        <h2 className="text-3xl font-bold text-slate-900">Everything you need in a single view</h2>
        <p className="text-sm text-slate-600">
          Group your seller information, billing details, items, taxes, payment QR, notes, and signature into one shareable document.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/10 transition hover:border-slate-400/40"
          >
            <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
