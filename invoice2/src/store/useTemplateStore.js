import { create } from "zustand";
import useInvoiceStore from "./useInvoiceStore.js";
import { buildUpiUri, generateQrDataUrl } from "../utils/qr.js";

const useTemplateStore = create((set, get) => ({
  layout: {
    density: "comfortable",
    showLogo: true,
    showSignature: true,
    showPayment: true,
    showGstinFields: true,
    showItemDescription: true
  },
  branding: {
    businessTagline: "",
    accentHex: "#111827",
    logo: { base64: null, widthPx: 120, heightPx: 60 },
    signature: { base64: null, widthPx: 140, heightPx: 60 }
  },
  invoiceDesign: {
    headerStyle: "classic",
    tableStyle: "boxed",
    fontScale: 1
  },
  payment: {
    upiEnabled: false,
    upi: {
      vpa: "",
      payeeName: "",
      amountMode: "auto",
      manualAmount: 0,
      note: "Invoice payment"
    },
    qr: {
      data: "",
      dataUrl: "",
      size: 180,
      errorCorrection: "M"
    }
  },

  setLayoutField: (path, value) => {
    set((s) => ({
      layout: { ...s.layout, [path[0]]: value }
    }));
  },

  setBrandingField: (path, value) => {
    if (path.length === 1) {
      set((s) => ({ branding: { ...s.branding, [path[0]]: value } }));
      return;
    }
    if (path[0] === "logo") {
      set((s) => ({ branding: { ...s.branding, logo: { ...s.branding.logo, [path[1]]: value } } }));
      return;
    }
    if (path[0] === "signature") {
      set((s) => ({ branding: { ...s.branding, signature: { ...s.branding.signature, [path[1]]: value } } }));
      return;
    }
    set((s) => ({ branding: { ...s.branding, [path[0]]: value } }));
  },

  setPaymentField: (path, value) => {
    const [a, b] = path;
    if (a === "upiEnabled") {
      set((s) => ({ payment: { ...s.payment, upiEnabled: value } }));
      return;
    }
    if (a === "upi") {
      set((s) => ({ payment: { ...s.payment, upi: { ...s.payment.upi, [b]: value } } }));
      return;
    }
    set((s) => ({ payment: { ...s.payment, [a]: value } }));
  },

  applyTemplate: (payload) => {
    set((s) => ({
      ...s,
      layout: { ...s.layout, ...(payload.layout || {}) },
      invoiceDesign: { ...s.invoiceDesign, ...(payload.invoiceDesign || {}) }
    }));
  },

  generateQr: async () => {
    const { payment } = get();
    const invoice = useInvoiceStore.getState();
    if (!payment.upiEnabled) {
      set((s) => ({ payment: { ...s.payment, qr: { ...s.payment.qr, data: "", dataUrl: "" } } }));
      return;
    }

    const amount =
      payment.upi.amountMode === "manual"
        ? Number(payment.upi.manualAmount || 0)
        : Number(invoice.totals.computed.grandTotal || 0);

    const data = buildUpiUri({
      vpa: payment.upi.vpa,
      payeeName: payment.upi.payeeName,
      amount,
      note: payment.upi.note
    });

    if (!payment.upi.vpa || !payment.upi.payeeName) {
      set((s) => ({ payment: { ...s.payment, qr: { ...s.payment.qr, data, dataUrl: "" } } }));
      return;
    }

    const dataUrl = await generateQrDataUrl(data, {
      size: payment.qr.size,
      errorCorrection: payment.qr.errorCorrection
    });

    set((s) => ({ payment: { ...s.payment, qr: { ...s.payment.qr, data, dataUrl } } }));
  }
}));

export default useTemplateStore;
