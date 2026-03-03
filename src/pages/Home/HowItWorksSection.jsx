import { steps } from "./data.js";

export default function HowItWorksSection() {
  return (
    <section className="mx-auto mt-16 max-w-6xl rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-900/10">
      <div className="flex flex-col gap-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-slate-400">How it works</p>
        <h2 className="text-3xl font-bold text-slate-900">Three steps to get paid faster</h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <article
            key={step.title}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">{step.title}</p>
            <p>{step.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
