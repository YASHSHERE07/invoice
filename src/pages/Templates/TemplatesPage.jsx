import TemplateCard from "./TemplateCard.jsx";
import useTemplateStore from "../../store/useTemplateStore.js";

const templates = [
  {
    id: "classic",
    title: "Classic",
    desc: "Clean, bordered sections. Good for most invoices.",
    payload: {
      invoiceDesign: {
        headerStyle: "classic",
        tableStyle: "boxed",
        fontScale: 1,
      },
      layout: { density: "comfortable" },
    },
  },
  {
    id: "minimal",
    title: "Minimal",
    desc: "Minimal borders with more whitespace.",
    payload: {
      invoiceDesign: {
        headerStyle: "minimal",
        tableStyle: "lines",
        fontScale: 1,
      },
      layout: { density: "comfortable" },
    },
  },
  {
    id: "compact",
    title: "Compact",
    desc: "Tighter layout to fit more items per page.",
    payload: {
      invoiceDesign: {
        headerStyle: "classic",
        tableStyle: "lines",
        fontScale: 0.95,
      },
      layout: { density: "compact" },
    },
  },
];

export default function TemplatesPage() {
  const applyTemplate = useTemplateStore((s) => s.applyTemplate);

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-3 py-6">
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-lg font-semibold">Templates</div>
          <div className="mt-1 text-sm text-slate-600">
            Templates only change layout settings (no persistence).
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {templates.map((t) => (
              <TemplateCard
                key={t.id}
                title={t.title}
                description={t.desc}
                onApply={() => applyTemplate(t.payload)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
