import { create } from "zustand";

export const currencyOptions = [
  { code: "INR", symbol: "₹", label: "Indian Rupee" },
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "British Pound" },
  { code: "AUD", symbol: "$", label: "Australian Dollar" },
  { code: "CAD", symbol: "$", label: "Canadian Dollar" },
  { code: "JPY", symbol: "¥", label: "Japanese Yen" },
];

const defaultCurrency = currencyOptions[0];

const useSettingsStore = create((set) => ({
  app: {
    docType: "invoice",
    currency: defaultCurrency,
    locale: "en-IN",
    dateFormat: "DD MMM YYYY",
    template: "simple",
  },
  ui: {
    drawerOpen: true,
    activePanel: "document",
    compactMode: false,
  },
  print: {
    paper: "A4",
    marginMm: 10,
    showFoldMarks: false,
  },

  setDocType: (docType) =>
    set((s) => ({
      app: { ...s.app, docType },
    })),

  setTemplate: (template) =>
    set((s) => ({
      app: { ...s.app, template },
    })),

  toggleDrawer: () =>
    set((s) => ({
      ui: { ...s.ui, drawerOpen: !s.ui.drawerOpen },
    })),

  setActivePanel: (activePanel) =>
    set((s) => ({
      ui: { ...s.ui, activePanel },
    })),

  setCurrencyCode: (code) =>
    set((s) => ({
      app: {
        ...s.app,
        currency: { ...s.app.currency, code },
      },
    })),

  setCurrency: (code) => {
    const selected = currencyOptions.find((c) => c.code === code) ?? defaultCurrency;
    set((s) => ({
      app: {
        ...s.app,
        currency: selected,
      },
    }));
  },
}));

export default useSettingsStore;
