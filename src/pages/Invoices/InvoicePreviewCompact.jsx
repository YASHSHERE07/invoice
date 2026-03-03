import React from "react";
import SelectedInvoicePaper from "./SelectedInvoicePaper.jsx";

export default function InvoicePreviewCompact() {
  return (
    <div className="relative w-full max-w-[640px]">
      <div className="rounded-xl border bg-white shadow-sm">
        <SelectedInvoicePaper />
      </div>
      <div className="mt-2 text-center text-xs text-slate-500">
        Printing uses a dedicated print view: consistent A4 output.
      </div>
    </div>
  );
}
