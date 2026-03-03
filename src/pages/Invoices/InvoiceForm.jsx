import { useMemo } from "react";
import useSettingsStore from "../../store/useSettingsStore.js";
import useInvoiceStore from "../../store/useInvoiceStore.js";
import useTemplateStore from "../../store/useTemplateStore.js";
import { fileToDataUrl } from "../../utils/fileToDataUrl.js";

function Field({ id, label, hint, children }) {
  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-slate-700"
      >
        {label}
      </label>
      {children}
      {hint ? <div className="text-[11px] text-slate-500">{hint}</div> : null}
    </div>
  );
}

function TextInput(props) {
  return (
    <input
      {...props}
      className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400 ${props.className || ""}`}
    />
  );
}

function TextArea(props) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400 ${props.className || ""}`}
    />
  );
}

function NumberInput({ value, onChange, min = 0, step = "any", ...rest }) {
  const safeValue = Number.isFinite(value) ? String(value) : "";
  return (
    <input
      {...rest}
      type="number"
      min={min}
      step={step}
      value={safeValue}
      onChange={(e) => {
        const v = e.target.value;
        onChange(v === "" ? 0 : Number(v));
      }}
      className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400"
    />
  );
}

export default function InvoiceForm({ activePanel }) {
  const docType = useSettingsStore((s) => s.app.docType);

  const meta = useInvoiceStore((s) => s.meta);
  const seller = useInvoiceStore((s) => s.seller);
  const buyer = useInvoiceStore((s) => s.buyer);
  const items = useInvoiceStore((s) => s.items);
  const totals = useInvoiceStore((s) => s.totals);

  const setMetaField = useInvoiceStore((s) => s.setMetaField);
  const setSellerField = useInvoiceStore((s) => s.setSellerField);
  const setBuyerField = useInvoiceStore((s) => s.setBuyerField);

  const addItem = useInvoiceStore((s) => s.addItem);
  const removeItem = useInvoiceStore((s) => s.removeItem);
  const updateItem = useInvoiceStore((s) => s.updateItem);

  const setDiscount = useInvoiceStore((s) => s.setDiscount);
  const setExtraCharge = useInvoiceStore((s) => s.setExtraCharge);
  const toggleGst = useInvoiceStore((s) => s.toggleGst);

  const layout = useTemplateStore((s) => s.layout);
  const branding = useTemplateStore((s) => s.branding);
  const payment = useTemplateStore((s) => s.payment);
  const setLayoutField = useTemplateStore((s) => s.setLayoutField);
  const setBrandingField = useTemplateStore((s) => s.setBrandingField);
  const setPaymentField = useTemplateStore((s) => s.setPaymentField);
  const generateQr = useTemplateStore((s) => s.generateQr);

  const stateHint =
    "Use 2-digit GST State Code if possible (e.g., 27 for Maharashtra).";

  const effectiveDateFields = useMemo(() => {
    return docType === "invoice"
      ? { secondLabel: "Due date", secondKey: "dueDate" }
      : { secondLabel: "Valid until", secondKey: "validUntil" };
  }, [docType]);

  if (activePanel === "document") {
    return (
      <div className="space-y-4">
        <Field
          id="docNo"
          label={docType === "invoice" ? "Invoice number" : "Quotation number"}
        >
          <TextInput
            id="docNo"
            value={meta.docNo}
            onChange={(e) => setMetaField("docNo", e.target.value)}
            placeholder="INV-001"
          />
        </Field>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id="issueDate" label="Issue date">
            <TextInput
              id="issueDate"
              type="date"
              value={meta.issueDate}
              onChange={(e) => setMetaField("issueDate", e.target.value)}
            />
          </Field>

          <Field id="secondDate" label={effectiveDateFields.secondLabel}>
            <TextInput
              id="secondDate"
              type="date"
              value={meta[effectiveDateFields.secondKey] || ""}
              onChange={(e) =>
                setMetaField(effectiveDateFields.secondKey, e.target.value)
              }
            />
          </Field>
        </div>

        <Field id="notes" label="Notes (optional)">
          <TextArea
            id="notes"
            rows={3}
            value={meta.notes}
            onChange={(e) => setMetaField("notes", e.target.value)}
            placeholder="Thank you for your business."
          />
        </Field>

        <Field id="terms" label="Terms (optional)">
          <TextArea
            id="terms"
            rows={3}
            value={meta.terms}
            onChange={(e) => setMetaField("terms", e.target.value)}
            placeholder="Payment due within 7 days."
          />
        </Field>
      </div>
    );
  }

  if (activePanel === "seller") {
    return (
      <div className="space-y-4">
        <Field id="sellerName" label="Business / Seller name">
          <TextInput
            id="sellerName"
            value={seller.name}
            onChange={(e) => setSellerField("name", e.target.value)}
          />
        </Field>

        <Field id="sellerAddress" label="Address">
          <TextArea
            id="sellerAddress"
            rows={3}
            value={seller.address}
            onChange={(e) => setSellerField("address", e.target.value)}
          />
        </Field>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id="sellerCity" label="City">
            <TextInput
              id="sellerCity"
              value={seller.city}
              onChange={(e) => setSellerField("city", e.target.value)}
            />
          </Field>
          <Field id="sellerState" label="State">
            <TextInput
              id="sellerState"
              value={seller.state}
              onChange={(e) => setSellerField("state", e.target.value)}
              placeholder="Maharashtra"
            />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id="sellerStateCode" label="State code" hint={stateHint}>
            <TextInput
              id="sellerStateCode"
              value={seller.stateCode}
              onChange={(e) => setSellerField("stateCode", e.target.value)}
              placeholder="27"
              inputMode="numeric"
            />
          </Field>

          <Field id="sellerGstin" label="GSTIN (optional)">
            <TextInput
              id="sellerGstin"
              value={seller.gstin}
              onChange={(e) => setSellerField("gstin", e.target.value)}
              placeholder="27ABCDE1234F1Z5"
            />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id="sellerPhone" label="Phone (optional)">
            <TextInput
              id="sellerPhone"
              value={seller.phone}
              onChange={(e) => setSellerField("phone", e.target.value)}
            />
          </Field>
          <Field id="sellerEmail" label="Email (optional)">
            <TextInput
              id="sellerEmail"
              value={seller.email}
              onChange={(e) => setSellerField("email", e.target.value)}
            />
          </Field>
        </div>
      </div>
    );
  }

  if (activePanel === "buyer") {
    return (
      <div className="space-y-4">
        <Field id="buyerName" label="Customer / Buyer name">
          <TextInput
            id="buyerName"
            value={buyer.name}
            onChange={(e) => setBuyerField("name", e.target.value)}
          />
        </Field>

        <Field id="buyerAddress" label="Address">
          <TextArea
            id="buyerAddress"
            rows={3}
            value={buyer.address}
            onChange={(e) => setBuyerField("address", e.target.value)}
          />
        </Field>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id="buyerCity" label="City">
            <TextInput
              id="buyerCity"
              value={buyer.city}
              onChange={(e) => setBuyerField("city", e.target.value)}
            />
          </Field>
          <Field id="buyerState" label="State">
            <TextInput
              id="buyerState"
              value={buyer.state}
              onChange={(e) => setBuyerField("state", e.target.value)}
              placeholder="Gujarat"
            />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id="buyerStateCode" label="State code" hint={stateHint}>
            <TextInput
              id="buyerStateCode"
              value={buyer.stateCode}
              onChange={(e) => setBuyerField("stateCode", e.target.value)}
              placeholder="24"
              inputMode="numeric"
            />
          </Field>

          <Field id="buyerGstin" label="GSTIN (optional)">
            <TextInput
              id="buyerGstin"
              value={buyer.gstin}
              onChange={(e) => setBuyerField("gstin", e.target.value)}
              placeholder="24ABCDE1234F1Z5"
            />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id="buyerPhone" label="Phone (optional)">
            <TextInput
              id="buyerPhone"
              value={buyer.phone}
              onChange={(e) => setBuyerField("phone", e.target.value)}
            />
          </Field>
          <Field id="buyerEmail" label="Email (optional)">
            <TextInput
              id="buyerEmail"
              value={buyer.email}
              onChange={(e) => setBuyerField("email", e.target.value)}
            />
          </Field>
        </div>
      </div>
    );
  }

  if (activePanel === "items") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm font-semibold">Line items</div>
          <button
            type="button"
            onClick={addItem}
            className="rounded-md bg-slate-900 px-3 py-1.5 text-sm text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            Add item
          </button>
        </div>

        <div className="space-y-3">
          {items.map((it, idx) => (
            <div key={it.id} className="rounded-xl border p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-semibold text-slate-500">
                  Item #{idx + 1}
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(it.id)}
                  className="rounded-md border px-2 py-1 text-xs hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400"
                  aria-label={`Remove item ${idx + 1}`}
                >
                  Remove
                </button>
              </div>

              <div className="mt-2 grid gap-3">
                <Field id={`itemName-${it.id}`} label="Name">
                  <TextInput
                    id={`itemName-${it.id}`}
                    value={it.name}
                    onChange={(e) =>
                      updateItem(it.id, { name: e.target.value })
                    }
                    placeholder="Service / Product"
                  />
                </Field>

                <Field id={`itemDesc-${it.id}`} label="Description (optional)">
                  <TextArea
                    id={`itemDesc-${it.id}`}
                    rows={2}
                    value={it.description}
                    onChange={(e) =>
                      updateItem(it.id, { description: e.target.value })
                    }
                    placeholder="Short details"
                  />
                </Field>

                <div className="grid gap-3 sm:grid-cols-4">
                  <Field id={`qty-${it.id}`} label="Qty">
                    <NumberInput
                      id={`qty-${it.id}`}
                      value={it.qty}
                      onChange={(v) => updateItem(it.id, { qty: v })}
                      min={0}
                      step="any"
                    />
                  </Field>

                  <Field id={`rate-${it.id}`} label="Rate">
                    <NumberInput
                      id={`rate-${it.id}`}
                      value={it.rate}
                      onChange={(v) => updateItem(it.id, { rate: v })}
                      min={0}
                      step="any"
                    />
                  </Field>

                  <Field id={`unit-${it.id}`} label="Unit">
                    <TextInput
                      id={`unit-${it.id}`}
                      value={it.unit}
                      onChange={(e) =>
                        updateItem(it.id, { unit: e.target.value })
                      }
                      placeholder="pcs"
                    />
                  </Field>

                  <Field id={`gst-${it.id}`} label="GST %">
                    <NumberInput
                      id={`gst-${it.id}`}
                      value={it.gstRate}
                      onChange={(v) => updateItem(it.id, { gstRate: v })}
                      min={0}
                      step="any"
                    />
                  </Field>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
          Tip: Keep table columns stable for clean printing. GST can be toggled
          in Totals.
        </div>
      </div>
    );
  }

  if (activePanel === "totals") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold">Totals & Tax</div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={totals.gstEnabled}
              onChange={toggleGst}
              className="h-4 w-4 accent-slate-900"
            />
            GST enabled
          </label>
        </div>

        <div className="rounded-xl border p-3">
          <div className="text-xs font-semibold text-slate-500">Discount</div>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <Field id="discountType" label="Type">
              <select
                id="discountType"
                value={totals.discount.type}
                onChange={(e) =>
                  setDiscount({
                    type: e.target.value,
                    value: totals.discount.value,
                  })
                }
                className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400"
              >
                <option value="none">None</option>
                <option value="flat">Flat</option>
                <option value="percent">Percent</option>
              </select>
            </Field>

            <Field id="discountValue" label="Value">
              <NumberInput
                id="discountValue"
                value={totals.discount.value}
                onChange={(v) =>
                  setDiscount({ type: totals.discount.type, value: v })
                }
                min={0}
                step="any"
              />
            </Field>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            Discount is applied before tax.
          </div>
        </div>

        <div className="rounded-xl border p-3">
          <div className="text-xs font-semibold text-slate-500">
            Extra charge
          </div>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <Field id="extraLabel" label="Label">
              <select
                id="extraLabel"
                value={totals.extraCharge.label}
                onChange={(e) =>
                  setExtraCharge({
                    label: e.target.value,
                    amount: totals.extraCharge.amount,
                  })
                }
                className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400"
              >
                <option value="Shipping">Shipping</option>
                <option value="Other">Other</option>
              </select>
            </Field>

            <Field id="extraAmount" label="Amount">
              <NumberInput
                id="extraAmount"
                value={totals.extraCharge.amount}
                onChange={(v) =>
                  setExtraCharge({ label: totals.extraCharge.label, amount: v })
                }
                min={0}
                step="any"
              />
            </Field>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            Extra charges are treated as taxable.
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
          GST type is decided by seller vs buyer state code: same → CGST/SGST,
          different → IGST.
        </div>
      </div>
    );
  }

  if (activePanel === "payment") {
    return (
      <div className="space-y-4">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={payment.upiEnabled}
            onChange={(e) => setPaymentField(["upiEnabled"], e.target.checked)}
            className="h-4 w-4 accent-slate-900"
          />
          Enable UPI payment + QR
        </label>

        {payment.upiEnabled ? (
          <div className="space-y-3 rounded-xl border p-3">
            <Field id="upiVpa" label="UPI VPA (pa)">
              <TextInput
                id="upiVpa"
                value={payment.upi.vpa}
                onChange={(e) =>
                  setPaymentField(["upi", "vpa"], e.target.value)
                }
                placeholder="example@bank"
              />
            </Field>

            <Field id="upiName" label="Payee name (pn)">
              <TextInput
                id="upiName"
                value={payment.upi.payeeName}
                onChange={(e) =>
                  setPaymentField(["upi", "payeeName"], e.target.value)
                }
                placeholder="Your Business"
              />
            </Field>

            <div className="grid gap-3 sm:grid-cols-2">
              <Field id="amountMode" label="Amount mode">
                <select
                  id="amountMode"
                  value={payment.upi.amountMode}
                  onChange={(e) =>
                    setPaymentField(["upi", "amountMode"], e.target.value)
                  }
                  className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400"
                >
                  <option value="auto">Auto (Grand Total)</option>
                  <option value="manual">Manual</option>
                </select>
              </Field>

              <Field id="manualAmount" label="Manual amount">
                <NumberInput
                  id="manualAmount"
                  value={payment.upi.manualAmount}
                  onChange={(v) => setPaymentField(["upi", "manualAmount"], v)}
                  min={0}
                  step="any"
                />
              </Field>
            </div>

            <Field id="upiNote" label="Note (tn) (optional)">
              <TextInput
                id="upiNote"
                value={payment.upi.note}
                onChange={(e) =>
                  setPaymentField(["upi", "note"], e.target.value)
                }
                placeholder="Invoice payment"
              />
            </Field>

            <button
              type="button"
              onClick={generateQr}
              className="w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              Generate / Refresh QR
            </button>

            <div className="text-[11px] text-slate-500">
              QR is generated in-memory only using the <code>qrcode</code>{" "}
              package.
            </div>
          </div>
        ) : (
          <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            Enable UPI to show payment box on the invoice.
          </div>
        )}
      </div>
    );
  }

  if (activePanel === "branding") {
    const onPickImage = async (file, type) => {
      if (!file) return;
      const dataUrl = await fileToDataUrl(file, { maxBytes: 2_000_000 });
      if (type === "logo") setBrandingField(["logo", "base64"], dataUrl);
      if (type === "signature")
        setBrandingField(["signature", "base64"], dataUrl);
    };

    return (
      <div className="space-y-4">
        <div className="rounded-xl border p-3">
          <div className="text-sm font-semibold">Branding</div>
          <div className="mt-3 space-y-3">
            <Field id="tagline" label="Business tagline (optional)">
              <TextInput
                id="tagline"
                value={branding.businessTagline}
                onChange={(e) =>
                  setBrandingField(["businessTagline"], e.target.value)
                }
                placeholder="Quality services delivered fast"
              />
            </Field>

            <Field id="accentHex" label="Accent color (hex)">
              <TextInput
                id="accentHex"
                value={branding.accentHex}
                onChange={(e) =>
                  setBrandingField(["accentHex"], e.target.value)
                }
                placeholder="#111827"
              />
            </Field>
          </div>
        </div>

        <div className="rounded-xl border p-3">
          <div className="text-sm font-semibold">Logo (base64 in-memory)</div>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <input
                id="logoFile"
                type="file"
                accept="image/*"
                onChange={(e) => onPickImage(e.target.files?.[0], "logo")}
                className="w-full text-sm"
              />
              <button
                type="button"
                onClick={() => setBrandingField(["logo", "base64"], null)}
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                Remove logo
              </button>
            </div>

            <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
              Logo renders inside a fixed box to prevent layout shift.
            </div>
          </div>
        </div>

        <div className="rounded-xl border p-3">
          <div className="text-sm font-semibold">
            Signature (base64 in-memory)
          </div>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <input
                id="sigFile"
                type="file"
                accept="image/*"
                onChange={(e) => onPickImage(e.target.files?.[0], "signature")}
                className="w-full text-sm"
              />
              <button
                type="button"
                onClick={() => setBrandingField(["signature", "base64"], null)}
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                Remove signature
              </button>
            </div>

            <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
              Signature box is fixed-size for stable preview and print.
            </div>
          </div>
        </div>

        <div className="rounded-xl border p-3">
          <div className="text-sm font-semibold">Layout toggles</div>
          <div className="mt-2 grid gap-2">
            {[
              ["showLogo", "Show logo"],
              ["showSignature", "Show signature"],
              ["showPayment", "Show payment box"],
              ["showItemDescription", "Show item description"],
              ["showGstinFields", "Show GSTIN fields"],
            ].map(([key, label]) => (
              <label
                key={key}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <span>{label}</span>
                <input
                  type="checkbox"
                  checked={!!layout[key]}
                  onChange={(e) => setLayoutField([key], e.target.checked)}
                  className="h-4 w-4 accent-slate-900"
                />
              </label>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
      Select a panel above to edit invoice details.
    </div>
  );
}
