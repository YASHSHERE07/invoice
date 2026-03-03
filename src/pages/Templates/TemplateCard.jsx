export default function TemplateCard({ title, description, onApply }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-1 text-sm text-slate-600">{description}</div>

      <button
        type="button"
        onClick={onApply}
        className="mt-4 w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
      >
        Apply
      </button>
    </div>
  );
}
