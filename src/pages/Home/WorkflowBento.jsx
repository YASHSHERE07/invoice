import { workflowTiles } from "./data.js";

export default function WorkflowBento() {
  return (
    <section className="mx-auto mt-16 max-w-6xl space-y-6 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-900/10">
      <div className="flex flex-col gap-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-slate-400">Bento grid</p>
        <h2 className="text-3xl font-bold text-slate-900">How the invoices page works</h2>
        <p className="text-sm text-slate-600">
          A compact map of the editor sidebar, live preview, and document logic that powers the invoice workflow.
        </p>
      </div>
      <div className="grid gap-6 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
        {workflowTiles.map((tile) => (
          <article
            key={tile.title}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm shadow-slate-900/5 transition hover:border-slate-400/60"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">
              {tile.badge}
            </span>
            <h3 className="text-lg font-semibold text-slate-900">{tile.title}</h3>
            <p className="leading-relaxed text-slate-600">{tile.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
