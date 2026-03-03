import { create } from "zustand";
import { computeTotals } from "../utils/gst.js";

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

const defaultState = () => ({
  meta: {
    docNo: "INV-001",
    issueDate: todayISO(),
    dueDate: todayISO(),
    validUntil: todayISO(),
    notes: "Thank you for your business.",
    terms: "Payment due within 7 days."
  },
  seller: {
    name: "Your Business",
    address: "Street / Area\nCity, State",
    city: "Pune",
    state: "Maharashtra",
    stateCode: "27",
    gstin: "",
    phone: "",
    email: ""
  },
  buyer: {
    name: "Customer Name",
    address: "Customer address line 1\nAddress line 2",
    city: "",
    state: "",
    stateCode: "",
    gstin: "",
    phone: "",
    email: ""
  },
  items: [
    {
      id: uid(),
      name: "Service",
      description: "Describe the work delivered.",
      qty: 1,
      rate: 1000,
      unit: "pcs",
      gstRate: 18
    }
  ],
  totals: {
    discount: { type: "none", value: 0 },
    extraCharge: { label: "Shipping", amount: 0 },
    gstEnabled: true,
    placeOfSupplyState: "",
    rounding: "nearest-rupee",
    computed: {
      subTotal: 0,
      discountAmount: 0,
      taxableValue: 0,
      taxType: "NONE",
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      grandTotal: 0,
      roundOff: 0
    }
  }
});

const useInvoiceStore = create((set, get) => ({
  ...defaultState(),

  recomputeTotals: () => {
    const state = get();
    const computed = computeTotals({
      seller: state.seller,
      buyer: state.buyer,
      items: state.items,
      totals: state.totals
    });

    set((s) => ({
      totals: {
        ...s.totals,
        computed
      }
    }));
  },

  setMetaField: (key, value) => {
    set((s) => ({ meta: { ...s.meta, [key]: value } }));
  },

  setSellerField: (key, value) => {
    set((s) => ({ seller: { ...s.seller, [key]: value } }));
    get().recomputeTotals();
  },

  setBuyerField: (key, value) => {
    set((s) => ({ buyer: { ...s.buyer, [key]: value } }));
    get().recomputeTotals();
  },

  addItem: () => {
    set((s) => ({
      items: [
        ...s.items,
        {
          id: uid(),
          name: "",
          description: "",
          qty: 1,
          rate: 0,
          unit: "pcs",
          gstRate: 18
        }
      ]
    }));
    get().recomputeTotals();
  },

  removeItem: (id) => {
    set((s) => ({ items: s.items.filter((x) => x.id !== id) }));
    get().recomputeTotals();
  },

  updateItem: (id, patch) => {
    set((s) => ({
      items: s.items.map((x) => (x.id === id ? { ...x, ...patch } : x))
    }));
    get().recomputeTotals();
  },

  setDiscount: ({ type, value }) => {
    set((s) => ({
      totals: {
        ...s.totals,
        discount: { type, value: Number(value) || 0 }
      }
    }));
    get().recomputeTotals();
  },

  setExtraCharge: ({ label, amount }) => {
    set((s) => ({
      totals: {
        ...s.totals,
        extraCharge: { label, amount: Number(amount) || 0 }
      }
    }));
    get().recomputeTotals();
  },

  toggleGst: () => {
    set((s) => ({
      totals: {
        ...s.totals,
        gstEnabled: !s.totals.gstEnabled
      }
    }));
    get().recomputeTotals();
  },

  setRounding: (rounding) => {
    set((s) => ({
      totals: {
        ...s.totals,
        rounding
      }
    }));
    get().recomputeTotals();
  },

  resetToDefaults: () => {
    const next = defaultState();
    set(() => next);
    set((s) => ({
      totals: {
        ...s.totals,
        computed: computeTotals({ seller: s.seller, buyer: s.buyer, items: s.items, totals: s.totals })
      }
    }));
  }
}));

useInvoiceStore.getState().recomputeTotals();

export default useInvoiceStore;
