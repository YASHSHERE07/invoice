import { useMemo, useEffect } from "react";
import useSettingsStore from "../../store/useSettingsStore.js";
import useInvoiceStore from "../../store/useInvoiceStore.js";
import useTemplateStore from "../../store/useTemplateStore.js";
import { formatDate } from "../../utils/formatDate.js";

function clampText(text = "", max = 120) {
  const t = String(text || "");
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}

function lineOrDash(s) {
  const t = (s || "").trim();
  return t ? t : "—";
}

function fmtMoney(amount, currency = "INR", locale = "en-IN") {
  const n = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(n);
  } catch {
    return `${n.toFixed(2)}`;
  }
}

export default function InvoicePaperCompact({ mode = "screen" }) {
  const docType = useSettingsStore((s) => s.app.docType);
  const locale = useSettingsStore((s) => s.app.locale);
  const currencyCode = useSettingsStore((s) => s.app.currency.code);

  const meta = useInvoiceStore((s) => s.meta);
  const seller = useInvoiceStore((s) => s.seller);
  const buyer = useInvoiceStore((s) => s.buyer);
  const items = useInvoiceStore((s) => s.items);
  const totals = useInvoiceStore((s) => s.totals);

  const layout = useTemplateStore((s) => s.layout);
  const branding = useTemplateStore((s) => s.branding);
  const payment = useTemplateStore((s) => s.payment);
  const ensureQrFresh = useTemplateStore((s) => s.generateQr);

  useEffect(() => {
    if (payment.upiEnabled && payment.upi.vpa && payment.upi.payeeName) {
      ensureQrFresh();
    }
  }, [payment.upiEnabled, payment.upi.vpa, payment.upi.payeeName, payment.upi.amountMode, payment.upi.manualAmount]);

  const title = docType === "invoice" ? "INVOICE" : "QUOTATION";
  const secondaryDateLabel = docType === "invoice" ? "Due date" : "Valid until";
  const secondaryDateValue = docType === "invoice" ? meta.dueDate : meta.validUntil;
  const accent = branding.accentHex || "#111827";

  const effectiveTaxLabel = useMemo(() => {
    if (!totals.gstEnabled) return "No GST";
    if (totals.computed.taxType === "CGST_SGST") return "CGST + SGST";
    if (totals.computed.taxType === "IGST") return "IGST";
    return "GST (needs state codes)";
  }, [totals.gstEnabled, totals.computed.taxType]);

  const paperClasses = mode === "print" ? "a4-paper" : "a4-paper screen-paper";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&display=swap');

        .ip-root {
          font-family: 'DM Sans', system-ui, sans-serif;
          color: #0f172a;
          background: #ffffff;
          font-size: 12px;
          line-height: 1.7;
          padding: 30px 34px;
          border-radius: 26px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 30px 70px rgba(15, 23, 42, 0.12);
          max-width: 780px;
          margin: 0 auto;
          position: relative;
        }

        .ip-header {
          position: relative;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          padding-bottom: 18px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.4);
          margin-bottom: 24px;
        }

        .ip-header::after {
          content: "";
          position: absolute;
          left: 0;
          top: -14px;
          width: 120px;
          height: 6px;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--accent-color, #111827), rgba(17, 24, 39, 0.15));
          opacity: 0.95;
        }

        .ip-seller-name {
          font-family: 'Lora', serif;
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin-bottom: 4px;
        }

        .ip-tagline {
          font-size: 11px;
          color: #718096;
          margin-bottom: 6px;
          letter-spacing: 0.04em;
        }

        .ip-seller-meta {
          font-size: 11px;
          color: #475569;
          line-height: 1.7;
        }

        .ip-gstin {
          font-size: 11px;
          font-weight: 600;
          color: #1e293b;
          margin-top: 2px;
        }

        .ip-doc-right {
          text-align: right;
          flex-shrink: 0;
          min-width: 160px;
        }

        .ip-doc-type {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--accent-color, #111827);
          margin-bottom: 4px;
        }

        .ip-doc-no {
          font-family: 'Lora', serif;
          font-size: 22px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 10px;
        }

        .ip-date-row {
          font-size: 11px;
          color: #475569;
          display: flex;
          justify-content: flex-end;
          gap: 6px;
          margin-bottom: 2px;
        }

        .ip-date-label {
          color: #94a3b8;
        }

        .ip-logo {
          width: 58px;
          height: 58px;
          flex-shrink: 0;
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          color: #cbd5f5;
          border-radius: 12px;
          overflow: hidden;
          background: #f8fafc;
        }

        .ip-parties {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1px;
          background: #e2e8f0;
          border-radius: 18px;
          overflow: hidden;
          margin-bottom: 20px;
        }

        .ip-party {
          background: #ffffff;
          padding: 16px 18px;
        }

        .ip-party-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #94a3b8;
          margin-bottom: 8px;
        }

        .ip-party-name {
          font-weight: 600;
          font-size: 13px;
          color: #0f172a;
          margin-bottom: 4px;
        }

        .ip-party-detail {
          font-size: 11px;
          color: #475569;
          line-height: 1.65;
        }

        .ip-party-gstin {
          font-size: 11px;
          color: #475569;
          margin-top: 4px;
        }

        .ip-table-wrap {
          border-radius: 18px;
          border: 1px solid #e5e7eb;
          overflow: hidden;
          box-shadow: 0 18px 45px rgba(15, 23, 42, 0.08);
          margin-bottom: 20px;
        }

        .ip-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
          table-layout: fixed;
          background: #ffffff;
        }

        .ip-table thead tr {
          background: #f1f5f9;
          border-bottom: 1px solid #dbe2ea;
        }

        .ip-table th {
          padding: 10px 14px;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #94a3b8;
          text-align: left;
        }

        .ip-table th.right { text-align: right; }

        .ip-table td {
          padding: 12px 14px;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: top;
          color: #1f2937;
        }

        .ip-table tbody tr:nth-child(even) {
          background: #f8fafc;
        }

        .ip-table tbody tr:hover {
          background: #f1f5f9;
        }

        .ip-table td.right { text-align: right; }

        .ip-item-name {
          font-weight: 600;
          color: #111827;
          font-size: 12px;
        }

        .ip-item-desc {
          font-size: 11px;
          color: #64748b;
          margin-top: 2px;
          white-space: pre-wrap;
        }

        .ip-item-gst {
          font-size: 10px;
          color: #94a3b8;
          margin-top: 2px;
          font-family: 'DM Mono', monospace;
        }

        .ip-item-amount {
          font-weight: 600;
          color: #0f172a;
          font-size: 12px;
        }

        .ip-empty-row {
          padding: 40px 0;
          text-align: center;
          color: #cbd5f5;
          font-size: 11px;
          letter-spacing: 0.14em;
        }

        .ip-bottom {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 16px;
          padding: 12px;
          border-radius: 20px;
          background: #f8fafc;
          border: 1px solid #e5e7eb;
          margin-bottom: 20px;
        }

        .ip-box {
          background: #ffffff;
          border-radius: 18px;
          border: 1px solid #e5e7eb;
          padding: 16px;
          box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
        }

        .ip-box-label {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #94a3b8;
          margin-bottom: 12px;
        }

        .ip-summary-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          font-size: 12px;
          color: #475569;
          padding: 4px 0;
        }

        .ip-summary-row.divider {
          border-top: 1px solid #f1f5f9;
          padding-top: 10px;
          margin-top: 10px;
        }

        .ip-summary-row.total {
          margin-top: 14px;
          padding: 12px 14px;
          border-radius: 12px;
          background: #0f172a;
          color: #f8fafc;
          font-size: 13px;
          font-weight: 600;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.25);
        }

        .ip-summary-row.total span {
          color: #cbd5f5;
        }

        .ip-summary-val {
          font-weight: 600;
          color: #0f172a;
        }

        .ip-summary-row.total .ip-summary-val {
          font-family: 'Lora', serif;
          font-size: 16px;
          color: #ffffff;
        }

        .ip-gst-warning {
          margin-top: 8px;
          padding: 10px 12px;
          background: #fef3c7;
          border-left: 3px solid #d97706;
          font-size: 10px;
          color: #92400e;
          line-height: 1.4;
        }

        .ip-payment-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ip-qr-box {
          width: 70px;
          height: 70px;
          border: 1px solid #e5e7eb;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          color: #94a3b8;
          border-radius: 12px;
          background: #f8fafc;
          overflow: hidden;
          box-shadow: inset 0 0 6px rgba(15, 23, 42, 0.08);
        }

        .ip-payment-detail {
          font-size: 11px;
          color: #475569;
          margin-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          line-height: 1.6;
        }

        .ip-payment-detail div {
          display: flex;
          justify-content: space-between;
          gap: 12px;
        }

        .ip-payment-detail span {
          font-weight: 600;
          color: #0f172a;
        }

        .ip-payment-hidden {
          font-size: 11px;
          color: #94a3b8;
          margin-top: 6px;
          font-style: italic;
        }

        .ip-text-content {
          font-size: 11px;
          color: #475569;
          white-space: pre-wrap;
          line-height: 1.7;
          background: #f8fafc;
          border-radius: 12px;
          padding: 10px;
          border: 1px dashed #e2e8f0;
        }

        .ip-sig-wrap {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .ip-sig-box {
          width: 90px;
          height: 52px;
          border-bottom: 1px solid #cbd5f5;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          color: #94a3b8;
          overflow: hidden;
          flex-shrink: 0;
        }

        .ip-sig-label {
          font-size: 10px;
          color: #94a3b8;
          margin-top: 6px;
          font-family: 'DM Mono', monospace;
          letter-spacing: 0.08em;
        }

        .ip-footer {
          margin-top: 30px;
          padding-top: 12px;
          border-top: 1px solid #e5e7eb;
          text-align: center;
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.3em;
          color: #94a3b8;
          text-transform: uppercase;
        }

        @media (max-width: 640px) {
          .ip-root {
            padding: 22px;
          }
          .ip-header {
            flex-direction: column;
            gap: 16px;
          }
          .ip-doc-right {
            text-align: left;
          }
          .ip-bottom {
            grid-template-columns: 1fr;
          }
          .ip-payment-top {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media print {
          .ip-root {
            border-radius: 0;
            box-shadow: none;
            border: none;
            padding: 0;
            margin: 0;
          }
          .ip-bottom,
          .ip-box,
          .ip-table-wrap {
            box-shadow: none;
            border-radius: 0;
          }
          .ip-text-content {
            border: none;
            background: transparent;
            padding: 0;
          }
        }

      `}</style>

      <article
        className={`${paperClasses} ip-root`}
        style={{
          borderColor: mode === "print" ? "transparent" : undefined,
          "--accent-color": accent
        }}
        aria-label="Invoice paper"
      >
        {/* ── Header ── */}
        <header className="ip-header">
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            {layout.showLogo && (
              <div className="ip-logo">
                {branding.logo.base64 ? (
                  <img
                    src={branding.logo.base64}
                    alt="Logo"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    width={branding.logo.widthPx}
                    height={branding.logo.heightPx}
                  />
                ) : (
                  "Logo"
                )}
              </div>
            )}
            <div>
              <div className="ip-seller-name">{clampText(lineOrDash(seller.name), 48)}</div>
              {branding.businessTagline && (
                <div className="ip-tagline">{clampText(branding.businessTagline, 64)}</div>
              )}
              <div className="ip-seller-meta">
                <div style={{ whiteSpace: "pre-wrap" }}>{clampText(seller.address, 120)}</div>
                {(seller.city || seller.state) && (
                  <div>{[seller.city, seller.state].filter(Boolean).join(", ")}</div>
                )}
                <div>
                  {[
                    seller.phone ? `${seller.phone}` : null,
                    seller.email ? `${seller.email}` : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </div>
              </div>
              {layout.showGstinFields && seller.gstin && (
                <div className="ip-gstin">GSTIN: {seller.gstin}</div>
              )}
            </div>
          </div>

          <div className="ip-doc-right">
            <div className="ip-doc-type">{title}</div>
            <div className="ip-doc-no">{lineOrDash(meta.docNo)}</div>
            <div className="ip-date-row">
              <span className="ip-date-label">Issue date</span>
              <span>{formatDate(meta.issueDate, locale)}</span>
            </div>
            <div className="ip-date-row">
              <span className="ip-date-label">{secondaryDateLabel}</span>
              <span>{formatDate(secondaryDateValue, locale)}</span>
            </div>
            {totals.gstEnabled && (
              <div className="ip-date-row">
                <span className="ip-date-label">Tax</span>
                <span>{effectiveTaxLabel}</span>
              </div>
            )}
          </div>
        </header>

        {/* ── Parties ── */}
        <div className="ip-parties">
          {[
            { label: "Bill From", entity: seller },
            { label: "Bill To", entity: buyer },
          ].map(({ label, entity }) => (
            <div key={label} className="ip-party">
              <div className="ip-party-label">{label}</div>
              <div className="ip-party-name">{lineOrDash(entity.name)}</div>
              <div className="ip-party-detail">
                <div style={{ whiteSpace: "pre-wrap" }}>{lineOrDash(entity.address)}</div>
                <div>{[entity.city, entity.state].filter(Boolean).join(", ") || "—"}</div>
              </div>
              {layout.showGstinFields && (
                <div className="ip-party-gstin">
                  <span style={{ fontWeight: 500 }}>GSTIN:</span> {lineOrDash(entity.gstin)}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Line Items ── */}
        <div className="ip-table-wrap">
          <table className="ip-table">
            <thead>
              <tr>
                <th style={{ width: "44%" }}>Item</th>
                <th className="right" style={{ width: "12%" }}>Qty</th>
                <th className="right" style={{ width: "18%" }}>Rate</th>
                <th className="right" style={{ width: "26%" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="ip-empty-row">No items yet</td>
                </tr>
              ) : (
                items.map((it) => {
                  const amount = (Number(it.qty) || 0) * (Number(it.rate) || 0);
                  return (
                    <tr key={it.id}>
                      <td>
                        <div className="ip-item-name">{lineOrDash(it.name)}</div>
                        {layout.showItemDescription && it.description && (
                          <div className="ip-item-desc">{clampText(it.description, 160)}</div>
                        )}
                        {totals.gstEnabled && (
                          <div className="ip-item-gst">GST {Number(it.gstRate || 0)}%</div>
                        )}
                      </td>
                      <td className="right">
                        {Number(it.qty) || 0} {it.unit || ""}
                      </td>
                      <td className="right">{fmtMoney(Number(it.rate) || 0, currencyCode, locale)}</td>
                      <td className="right">
                        <span className="ip-item-amount">{fmtMoney(amount, currencyCode, locale)}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ── Summary + Payment ── */}
        <div className="ip-bottom">
          {/* Summary */}
          <div className="ip-box">
            <div className="ip-box-label">Summary</div>

            <div className="ip-summary-row">
              <span>Subtotal</span>
              <span className="ip-summary-val">{fmtMoney(totals.computed.subTotal, currencyCode, locale)}</span>
            </div>

            {totals.discount.type !== "none" && (
              <div className="ip-summary-row">
                <span>Discount</span>
                <span className="ip-summary-val">− {fmtMoney(totals.computed.discountAmount, currencyCode, locale)}</span>
              </div>
            )}

            {totals.extraCharge.amount > 0 && (
              <div className="ip-summary-row">
                <span>{totals.extraCharge.label}</span>
                <span className="ip-summary-val">{fmtMoney(totals.extraCharge.amount, currencyCode, locale)}</span>
              </div>
            )}

            <div className="ip-summary-row divider">
              <span>Taxable value</span>
              <span className="ip-summary-val">{fmtMoney(totals.computed.taxableValue, currencyCode, locale)}</span>
            </div>

            {totals.gstEnabled && (
              <>
                {totals.computed.taxType === "CGST_SGST" ? (
                  <>
                    <div className="ip-summary-row">
                      <span>CGST</span>
                      <span className="ip-summary-val">{fmtMoney(totals.computed.cgstAmount, currencyCode, locale)}</span>
                    </div>
                    <div className="ip-summary-row">
                      <span>SGST</span>
                      <span className="ip-summary-val">{fmtMoney(totals.computed.sgstAmount, currencyCode, locale)}</span>
                    </div>
                  </>
                ) : totals.computed.taxType === "IGST" ? (
                  <div className="ip-summary-row">
                    <span>IGST</span>
                    <span className="ip-summary-val">{fmtMoney(totals.computed.igstAmount, currencyCode, locale)}</span>
                  </div>
                ) : (
                  <div className="ip-gst-warning">
                    GST enabled — add seller &amp; buyer state codes to compute CGST/SGST vs IGST.
                  </div>
                )}
              </>
            )}

            <div className="ip-summary-row total">
              <span>Grand total</span>
              <span className="ip-summary-val">{fmtMoney(totals.computed.grandTotal, currencyCode, locale)}</span>
            </div>

            {Math.abs(totals.computed.roundOff || 0) > 0.0001 && (
              <div className="ip-summary-row">
                <span>Round off</span>
                <span className="ip-summary-val">{fmtMoney(totals.computed.roundOff, currencyCode, locale)}</span>
              </div>
            )}
          </div>

          {/* Payment */}
          <div className="ip-box">
            <div className="ip-box-label">Payment</div>
            <div className="ip-payment-top">
              <div style={{ fontSize: 11, color: "#999" }}>UPI QR (optional)</div>
              <div className="ip-qr-box">
                {layout.showPayment && payment.upiEnabled && payment.qr.dataUrl ? (
                  <img
                    src={payment.qr.dataUrl}
                    alt="UPI QR"
                    width={payment.qr.size}
                    height={payment.qr.size}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                ) : "QR"}
              </div>
            </div>

            {layout.showPayment && payment.upiEnabled ? (
              <div className="ip-payment-detail">
                <div><span>VPA:</span> {lineOrDash(payment.upi.vpa)}</div>
                <div><span>Payee:</span> {lineOrDash(payment.upi.payeeName)}</div>
                <div>
                  <span>Amount:</span>{" "}
                  {payment.upi.amountMode === "manual"
                    ? fmtMoney(payment.upi.manualAmount, currencyCode, locale)
                    : fmtMoney(totals.computed.grandTotal, currencyCode, locale)}
                </div>
                {payment.upi.note && (
                  <div><span>Note:</span> {clampText(payment.upi.note, 60)}</div>
                )}
              </div>
            ) : (
              <div className="ip-payment-hidden">Payment details hidden.</div>
            )}
          </div>
        </div>

        {/* ── Notes + Terms ── */}
        <div className="ip-bottom">
          <div className="ip-box">
            <div className="ip-box-label">Notes</div>
            <div className="ip-text-content">{meta.notes || "—"}</div>
          </div>

          <div className="ip-box">
            <div className="ip-box-label">Terms</div>
            <div className="ip-sig-wrap">
              <div className="ip-text-content" style={{ flex: 1 }}>{meta.terms || "—"}</div>

              {layout.showSignature && (
                <div style={{ textAlign: "center", flexShrink: 0 }}>
                  <div className="ip-sig-box">
                    {branding.signature.base64 ? (
                      <img
                        src={branding.signature.base64}
                        alt="Signature"
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                        width={branding.signature.widthPx}
                        height={branding.signature.heightPx}
                      />
                    ) : "Sign"}
                  </div>
                  <div className="ip-sig-label">Authorized</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <footer className="ip-footer">
          Generated using a client-only invoice builder · Print-to-PDF supported
        </footer>
      </article>
    </>
  );
}
