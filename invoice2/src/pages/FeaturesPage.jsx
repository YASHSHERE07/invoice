const featureGroups = [
  {
    title: "Realtime preview",
    detail:
      "Every keystroke updates the invoice preview so you can verify layout, totals, and branding without switching tabs."
  },
  {
    title: "Multiple templates",
    detail:
      "Toggle between Simple, Dark, and Compact schemes instantly and see how your brand behaves in each context."
  },
  {
    title: "Standalone PDF",
    detail:
      "The print route renders a dedicated A4-friendly view so exporting to PDF or printing never distorts the page."
  },
  {
    title: "Full control",
    detail:
      "Adjust document info, buyer/seller details, item rows, taxes, payment QR, and notes from a single editor pane."
  },
  {
    title: "Performance",
    detail:
      "Everything runs client-side; there is no backend, so the experience stays snappy even on modest hardware."
  },
  {
    title: "Custom branding",
    detail:
      "Upload your logo, adjust accent colors, and show official signature blocks to keep the tone professional."
  }
];

const roadmap = [
  "Launch builder → Fill out seller/buyer data and items.",
  "Pick a template that fits your customer-facing style.",
  "Enable GST/UPI payment settings in the editor.",
  "Print to PDF or export directly from the `Print / PDF` control."
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="px-4 pb-20 pt-24 lg:px-8">
        <section className="mx-auto max-w-6xl space-y-6 rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-lg shadow-slate-900/5">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
              Feature hub
            </p>
            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Everything you need to design beautiful invoices
            </h1>
            <p className="text-base text-slate-600">
              The builder combines a structured editor with polished templates, real-time preview, and print-ready output for
              a seamless invoicing workflow.
            </p>
            <div className="flex flex-wrap gap-3 text-xs">
              <span className="rounded-full border border-emerald-500/40 bg-emerald-50 px-4 py-1 font-semibold uppercase tracking-[0.3em] text-emerald-600">
                Live preview
              </span>
              <span className="rounded-full border border-indigo-500/40 bg-indigo-50 px-4 py-1 font-semibold uppercase tracking-[0.3em] text-indigo-600">
                Print friendly
              </span>
              <span className="rounded-full border border-slate-300 bg-white px-4 py-1 font-semibold uppercase tracking-[0.3em] text-slate-600">
                Client only
              </span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featureGroups.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-900/5"
              >
                <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{feature.detail}</p>
              </article>
            ))}
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-inner shadow-slate-900/5">
            <header className="flex flex-col gap-2 border-b border-slate-100 pb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">Workflow</p>
              <h3 className="text-2xl font-bold text-slate-900">How features connect</h3>
            </header>
            <ol className="mt-6 space-y-3 text-sm text-slate-700">
              {roadmap.map((item, index) => (
                <li key={item} className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>
        </section>
      </main>
    </div>
  );
}
