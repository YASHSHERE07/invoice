export const features = [
  {
    title: "Live Preview",
    description: "Every change you make in the editor renders immediately so you never guess how the final PDF will look."
  },
  {
    title: "Print-ready",
    description: "Built for A4/letter sizes with fold-mark safe padding, so exporting to PDF yields a perfect invoice."
  },
  {
    title: "Template Harmony",
    description: "Switch between Simple, Dark, and Compact layouts and keep your brand identity consistent."
  },
  {
    title: "No Backend",
    description: "The entire experience runs in the browser — no login, no delays, just fast invoice creation."
  }
];

export const steps = [
  { title: "1. Choose template", detail: "Pick the design that reflects your brand from the top bar." },
  { title: "2. Populate data", detail: "Fill in seller, buyer, items, notes, and taxes using the editor sidebar." },
  { title: "3. Print or send", detail: "Export a PDF or share the layout directly from the builder." }
];

export const workflowTiles = [
  {
    title: "Modular editor panels",
    badge: "Sidebar",
    description:
      "Document, Seller, Buyer, Items, Totals, Payment, and Branding panels live in CreateInvoiceSheet and `useSettingsStore` keeps track of the active panel plus the drawer state for responsive editing."
  },
  {
    title: "Document metadata",
    badge: "Meta",
    description:
      "Invoice number, dates, notes, and payment terms are wired through `useInvoiceStore.meta`, and `setMetaField` keeps them editable anywhere you swap panels."
  },
  {
    title: "Line items & quantities",
    badge: "Items",
    description:
      "Every row is stored in `useInvoiceStore.items`; `addItem`, `removeItem`, and `updateItem` mutate the array and trigger `recomputeTotals` so the preview stays accurate."
  },
  {
    title: "Tax & totals tuning",
    badge: "Totals",
    description:
      "Discounts, extra charges, GST toggles, rounding, and the computed totals object are all derived from `computeTotals` in `src/utils/gst.js`, giving you instant math behind the scenes."
  },
  {
    title: "Live A4 preview",
    badge: "Preview",
    description:
      "InvoicePreview wraps Topbar and SelectedInvoicePaper so templates (Simple, Dark, Compact) and the live canvas always reflect the latest form data inside a fixed A4 frame."
  },
  {
    title: "Templates & output",
    badge: "Topbar",
    description:
      "Topbar exposes the invoice/quotation toggle, template dropdown, reset button, and Print/PDF action that routes to `/print?from=...`, keeping share, print, and theme controls in reach."
  }
];
