import { motion } from "framer-motion";
import { FadeUp } from "./shared.jsx";

const steps = [
  {
    num: "01",
    title: "Choose template",
    detail: "Pick the design that reflects your brand from the top bar.",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
        <rect x="1" y="1" width="6" height="6" rx="1" />
        <rect x="9" y="1" width="6" height="6" rx="1" />
        <rect x="1" y="9" width="6" height="6" rx="1" />
        <rect x="9" y="9" width="6" height="6" rx="1" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Populate data",
    detail: "Fill in seller, buyer, items, notes, and taxes using the editor sidebar.",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
        <path d="M2 4h12M2 8h8M2 12h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Print or send",
    detail: "Export a PDF or share the layout directly from the builder.",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
        <path d="M3 5.5V3h10v2.5M3 10.5H2v-5h12v5h-1" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="8.5" width="10" height="4.5" rx="0.5" />
      </svg>
    ),
  },
];

export default function StepsSection() {
  return (
    <section className="mx-auto mt-20 max-w-6xl">
      <FadeUp className="mb-10 text-center">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.45em] text-slate-400">How it works</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Three steps to get paid faster</h2>
      </FadeUp>
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, i) => (
          <FadeUp key={step.title} delay={i * 0.1}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="pointer-events-none absolute -right-3 -top-4 select-none text-[72px] font-black text-slate-50 leading-none">{step.num}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-500 ring-1 ring-indigo-100">{step.icon}</span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">Step {step.num}</p>
                <h3 className="mt-1 text-[14px] font-semibold tracking-tight text-slate-900">{step.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">{step.detail}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 md:block">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm text-slate-300">
                    <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3 w-3">
                      <path d="M2 1.5L5.5 4 2 6.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              )}
            </motion.article>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
