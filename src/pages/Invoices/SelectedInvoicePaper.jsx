import useSettingsStore from "../../store/useSettingsStore.js";
import InvoicePaperSimple from "./InvoicePaperSimple.jsx";
import InvoicePaperDark from "./InvoicePaperDark.jsx";
import InvoicePaperCompact from "./InvoicePaperCompact.jsx";

const templates = {
  simple: InvoicePaperSimple,
  dark: InvoicePaperDark,
  compact: InvoicePaperCompact
};

export default function SelectedInvoicePaper(props) {
  const template = useSettingsStore((s) => s.app.template) || "simple";
  const Paper = templates[template] || InvoicePaperSimple;
  return <Paper {...props} />;
}
