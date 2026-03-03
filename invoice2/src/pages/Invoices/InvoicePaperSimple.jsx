import { useMemo, useEffect } from "react";
import useSettingsStore from "../../store/useSettingsStore.js";
import useInvoiceStore from "../../store/useInvoiceStore.js";
import useTemplateStore from "../../store/useTemplateStore.js";
import { formatDate } from "../../utils/formatDate.js";

/* ── Fonts: IBM Plex Sans + IBM Plex Mono ── */
if (typeof document !== "undefined" && !document.getElementById("inv-fonts-classic")) {
  const l = document.createElement("link");
  l.id = "inv-fonts-classic";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap";
  document.head.appendChild(l);
}

/* ── helpers ── */
function clampText(text = "", max = 120) {
  const t = String(text || "");
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}
function ld(s) {
  return (s || "").trim() || "—";
}
function fmtMoney(amount, currency = "INR", locale = "en-IN") {
  const n = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 2 }).format(n);
  } catch { return `${n.toFixed(2)}`; }
}

/* ── Design tokens ── */
const WHITE   = "#FFFFFF";
const BG      = "#F7F8FA";
const BORDER  = "#D8DCE4";
const BORDER2 = "#E8EBF0";
const TEXT     = "#1A1E2A";
const TEXT2    = "#4B5263";
const TEXT3    = "#8A92A3";
const THEAD_BG = "#F0F2F6";

export default function InvoicePaperSimple() {
  const docType      = useSettingsStore((s) => s.app.docType);
  const locale       = useSettingsStore((s) => s.app.locale);
  const currencyCode = useSettingsStore((s) => s.app.currency.code);

  const meta   = useInvoiceStore((s) => s.meta);
  const seller = useInvoiceStore((s) => s.seller);
  const buyer  = useInvoiceStore((s) => s.buyer);
  const items  = useInvoiceStore((s) => s.items);
  const totals = useInvoiceStore((s) => s.totals);

  const layout        = useTemplateStore((s) => s.layout);
  const branding      = useTemplateStore((s) => s.branding);
  const payment       = useTemplateStore((s) => s.payment);
  const ensureQrFresh = useTemplateStore((s) => s.generateQr);

  useEffect(() => {
    if (payment.upiEnabled && payment.upi.vpa && payment.upi.payeeName) ensureQrFresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payment.upiEnabled, payment.upi.vpa, payment.upi.payeeName, payment.upi.amountMode, payment.upi.manualAmount]);

  const title              = docType === "invoice" ? "INVOICE" : "QUOTATION";
  const secondaryDateLabel = docType === "invoice" ? "Due Date"    : "Valid Until";
  const secondaryDateValue = docType === "invoice" ? meta.dueDate  : meta.validUntil;

  const accent = branding.accentHex && branding.accentHex !== "#111827" ? branding.accentHex : "#2563EB";

  const effectiveTaxLabel = useMemo(() => {
    if (!totals.gstEnabled) return "No GST";
    if (totals.computed.taxType === "CGST_SGST") return "CGST + SGST";
    if (totals.computed.taxType === "IGST") return "IGST";
    return "GST (missing state codes)";
  }, [totals.gstEnabled, totals.computed.taxType]);

  const F = {
    sans : "'IBM Plex Sans', system-ui, sans-serif",
    mono : "'IBM Plex Mono', monospace",
  };

  /* reusable border style */
  const B = `1px solid ${BORDER}`;

  return (
    <article
      style={{
        fontFamily: F.sans,
        background: WHITE,
        color: TEXT,
        maxWidth: 900,
        margin: "0 auto",
        border: B,
        boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
      }}
    >
      

      {/* ══════════════════════════════════
          HEADER — accent top bar + info row
      ══════════════════════════════════ */}

      {/* Thin accent bar */}
      <div style={{ height: 4, background: accent }} />

      <header style={{ padding: "32px 40px 28px", borderBottom: B }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24 }}>

          {/* Left: Logo + company */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
            {layout.showLogo && (
              <div
                style={{
                  width: 60, height: 60, flexShrink: 0,
                  border: B, borderRadius: 6, overflow: "hidden",
                  background: BG,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                {branding.logo.base64 ? (
                  <img src={branding.logo.base64} alt="Logo"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    width={branding.logo.widthPx} height={branding.logo.heightPx}
                  />
                ) : (
                  <span style={{ fontFamily: F.mono, fontSize: 9, color: TEXT3, letterSpacing: "0.08em" }}>LOGO</span>
                )}
              </div>
            )}

            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: TEXT, letterSpacing: "-0.01em", lineHeight: 1.2 }}>
                {clampText(ld(seller.name), 40)}
              </div>
              {branding.businessTagline && (
                <div style={{ fontSize: 12, color: TEXT3, marginTop: 4, fontWeight: 300 }}>
                  {clampText(branding.businessTagline, 70)}
                </div>
              )}
              <div style={{ marginTop: 10, fontSize: 12, color: TEXT2, lineHeight: 1.65 }}>
                {seller.address && <div>{seller.address}</div>}
                {(seller.city || seller.state) && (
                  <div>{[seller.city, seller.state].filter(Boolean).join(", ")}</div>
                )}
                {layout.showGstinFields && seller.gstin && (
                  <div style={{ marginTop: 4 }}>
                    <span style={{ color: TEXT3, fontWeight: 400 }}>GSTIN: </span>
                    <span style={{ fontFamily: F.mono, fontSize: 11 }}>{seller.gstin}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Doc type + number + dates */}
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10, marginBottom: 12 }}>
              <span
                style={{
                  fontFamily: F.sans,
                  fontSize: 18,
                  fontWeight: 700,
                  color: accent,
                  letterSpacing: "0.04em",
                }}
              >
                {title}
              </span>
            </div>

            <div
              style={{
                display: "inline-block",
                border: B,
                borderRadius: 4,
                overflow: "hidden",
                fontSize: 12,
              }}
            >
              {[
                { label: "Number",           value: `#${ld(meta.docNo)}` },
                { label: "Issue Date",        value: formatDate(meta.issueDate, locale) },
                { label: secondaryDateLabel, value: formatDate(secondaryDateValue, locale) },
              ].map(({ label, value }, i) => (
                <div
                  key={label}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "110px 160px",
                    borderTop: i === 0 ? "none" : `1px solid ${BORDER2}`,
                  }}
                >
                  <div
                    style={{
                      padding: "7px 12px",
                      background: THEAD_BG,
                      color: TEXT3,
                      fontWeight: 500,
                      fontSize: 11,
                      borderRight: `1px solid ${BORDER2}`,
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      padding: "7px 12px",
                      fontFamily: F.mono,
                      fontSize: 11,
                      color: TEXT,
                      background: WHITE,
                    }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════
          PARTIES
      ══════════════════════════════════ */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: B }}>
        {/* Bill From */}
        <div style={{ padding: "22px 40px", borderRight: B }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: accent,
              textTransform: "uppercase",
              marginBottom: 12,
              paddingBottom: 8,
              borderBottom: `2px solid ${accent}`,
              display: "inline-block",
            }}
          >
            Bill From
          </div>
          <PartyInfo name={seller.name} address={seller.address} city={seller.city} state={seller.state}
            gstin={layout.showGstinFields ? seller.gstin : null} F={F} />
        </div>

        {/* Bill To */}
        <div style={{ padding: "22px 40px" }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: accent,
              textTransform: "uppercase",
              marginBottom: 12,
              paddingBottom: 8,
              borderBottom: `2px solid ${accent}`,
              display: "inline-block",
            }}
          >
            Bill To
          </div>
          <PartyInfo name={buyer.name} address={buyer.address} city={buyer.city} state={buyer.state}
            gstin={layout.showGstinFields ? buyer.gstin : null} F={F} />
        </div>
      </section>

      {/* ══════════════════════════════════
          ITEMS TABLE
      ══════════════════════════════════ */}
      <section style={{ borderBottom: B }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: THEAD_BG }}>
              {[
                { label: "Item / Description", align: "left",  width: "auto" },
                { label: "Qty",                align: "center",width: 72 },
                { label: "Unit Price",         align: "right", width: 120 },
                { label: "Amount",             align: "right", width: 130 },
              ].map((h) => (
                <th
                  key={h.label}
                  style={{
                    padding: "11px 16px",
                    textAlign: h.align,
                    fontSize: 11,
                    fontWeight: 600,
                    color: TEXT2,
                    letterSpacing: "0.04em",
                    borderBottom: B,
                    width: h.width !== "auto" ? h.width : undefined,
                    fontFamily: F.sans,
                  }}
                >
                  {h.label.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ padding: "48px 16px", textAlign: "center", color: TEXT3, fontSize: 13, fontStyle: "italic" }}>
                  No items added yet.
                </td>
              </tr>
            ) : (
              items.map((it, idx) => {
                const amount = (Number(it.qty) || 0) * (Number(it.rate) || 0);
                const isEven = idx % 2 === 0;
                return (
                  <tr key={it.id} style={{ background: isEven ? WHITE : BG, borderBottom: `1px solid ${BORDER2}` }}>
                    <td style={{ padding: "14px 16px", verticalAlign: "top" }}>
                      <div style={{ fontWeight: 500, color: TEXT }}>{ld(it.name)}</div>
                      {layout.showItemDescription && it.description && (
                        <div style={{ fontSize: 11, color: TEXT3, marginTop: 4, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>
                          {clampText(it.description, 160)}
                        </div>
                      )}
                      {totals.gstEnabled && (
                        <span
                          style={{
                            display: "inline-block",
                            marginTop: 6,
                            fontFamily: F.mono,
                            fontSize: 10,
                            color: TEXT2,
                            background: THEAD_BG,
                            border: `1px solid ${BORDER}`,
                            padding: "1px 7px",
                            borderRadius: 3,
                          }}
                        >
                          GST {Number(it.gstRate || 0)}%
                        </span>
                      )}
                    </td>
                    <td style={{ padding: "14px 16px", textAlign: "center", verticalAlign: "top", fontFamily: F.mono, fontSize: 12, color: TEXT2 }}>
                      {Number(it.qty) || 0} {it.unit || ""}
                    </td>
                    <td style={{ padding: "14px 16px", textAlign: "right", verticalAlign: "top", fontFamily: F.mono, fontSize: 12, color: TEXT2 }}>
                      {fmtMoney(Number(it.rate) || 0, currencyCode, locale)}
                    </td>
                    <td style={{ padding: "14px 16px", textAlign: "right", verticalAlign: "top", fontFamily: F.mono, fontSize: 13, fontWeight: 500, color: TEXT }}>
                      {fmtMoney(amount, currencyCode, locale)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </section>

      {/* ══════════════════════════════════
          TOTALS + PAYMENT ROW
      ══════════════════════════════════ */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 320px", borderBottom: B }}>

        {/* Payment info */}
        <div style={{ padding: "28px 40px", borderRight: B }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", color: accent, textTransform: "uppercase", marginBottom: 16, paddingBottom: 8, borderBottom: `2px solid ${accent}`, display: "inline-block" }}>
            Payment
          </div>

          {layout.showPayment && payment.upiEnabled ? (
            <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
              {/* QR */}
              <div style={{ flexShrink: 0, border: B, borderRadius: 6, padding: 6, background: WHITE }}>
                <div style={{ width: 72, height: 72, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {payment.qr.dataUrl ? (
                    <img src={payment.qr.dataUrl} alt="UPI QR"
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      width={payment.qr.size} height={payment.qr.size}
                    />
                  ) : (
                    <span style={{ fontFamily: F.mono, fontSize: 8, color: TEXT3 }}>QR</span>
                  )}
                </div>
                <div style={{ textAlign: "center", fontSize: 9, color: TEXT3, marginTop: 4, letterSpacing: "0.08em" }}>SCAN TO PAY</div>
              </div>

              {/* UPI details */}
              <div style={{ fontSize: 12, lineHeight: 1.8 }}>
                {[
                  { label: "VPA",    val: ld(payment.upi.vpa) },
                  { label: "Payee",  val: ld(payment.upi.payeeName) },
                  { label: "Amount", val: payment.upi.amountMode === "manual" ? fmtMoney(payment.upi.manualAmount, currencyCode, locale) : fmtMoney(totals.computed.grandTotal, currencyCode, locale) },
                ].map(({ label, val }) => (
                  <div key={label}>
                    <span style={{ color: TEXT3, fontWeight: 500, minWidth: 55, display: "inline-block" }}>{label}:</span>
                    <span style={{ fontFamily: F.mono, fontSize: 11, color: TEXT, marginLeft: 6 }}>{val}</span>
                  </div>
                ))}
                {payment.upi.note && (
                  <div style={{ marginTop: 8, fontSize: 11, color: TEXT3, fontStyle: "italic" }}>{clampText(payment.upi.note, 90)}</div>
                )}
              </div>
            </div>
          ) : (
            <div style={{ fontSize: 12, color: TEXT3, fontStyle: "italic" }}>No payment details provided.</div>
          )}
        </div>

        {/* Summary table */}
        <div style={{ padding: "28px 32px" }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", color: accent, textTransform: "uppercase", marginBottom: 16, paddingBottom: 8, borderBottom: `2px solid ${accent}`, display: "inline-block" }}>
            Summary
          </div>

          <div style={{ fontSize: 12, display: "flex", flexDirection: "column", gap: 0 }}>
            <TRow label="Subtotal" value={fmtMoney(totals.computed.subTotal, currencyCode, locale)} F={F} />

            {totals.discount.type !== "none" && (
              <TRow label="Discount" value={`− ${fmtMoney(totals.computed.discountAmount, currencyCode, locale)}`} F={F} dim />
            )}
            {totals.extraCharge.amount > 0 && (
              <TRow label={totals.extraCharge.label} value={fmtMoney(totals.extraCharge.amount, currencyCode, locale)} F={F} />
            )}

            <div style={{ height: 1, background: BORDER2, margin: "8px 0" }} />
            <TRow label="Taxable Value" value={fmtMoney(totals.computed.taxableValue, currencyCode, locale)} F={F} />

            {totals.gstEnabled && (
              totals.computed.taxType === "CGST_SGST" ? (
                <>
                  <TRow label="CGST" value={fmtMoney(totals.computed.cgstAmount, currencyCode, locale)} F={F} dim />
                  <TRow label="SGST" value={fmtMoney(totals.computed.sgstAmount, currencyCode, locale)} F={F} dim />
                </>
              ) : totals.computed.taxType === "IGST" ? (
                <TRow label="IGST" value={fmtMoney(totals.computed.igstAmount, currencyCode, locale)} F={F} dim />
              ) : (
                <div style={{ marginTop: 6, fontSize: 11, color: "#92600A", background: "#FEF9EC", border: "1px solid #F6CC6A", borderRadius: 4, padding: "8px 10px", lineHeight: 1.5 }}>
                  Add state codes to resolve tax type.
                </div>
              )
            )}

            <div style={{ height: 1, background: BORDER, margin: "8px 0" }} />

            {/* Grand total row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 12px",
                background: accent,
                borderRadius: 5,
                marginTop: 2,
              }}
            >
              <span style={{ fontFamily: F.sans, fontSize: 13, fontWeight: 600, color: WHITE, letterSpacing: "0.01em" }}>
                Grand Total
              </span>
              <span style={{ fontFamily: F.mono, fontSize: 15, fontWeight: 500, color: WHITE, letterSpacing: "0.02em" }}>
                {fmtMoney(totals.computed.grandTotal, currencyCode, locale)}
              </span>
            </div>

            {Math.abs(totals.computed.roundOff || 0) > 0.0001 && (
              <TRow label="Round Off" value={fmtMoney(totals.computed.roundOff, currencyCode, locale)} F={F} dim />
            )}

            <div style={{ marginTop: 12, padding: "6px 10px", background: THEAD_BG, border: B, borderRadius: 4, textAlign: "center", fontFamily: F.mono, fontSize: 10, color: TEXT3, letterSpacing: "0.1em" }}>
              {effectiveTaxLabel}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          NOTES + TERMS + SIGNATURE
      ══════════════════════════════════ */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: B }}>
        <div style={{ padding: "24px 40px", borderRight: B }}>
          <SectionLabel label="Notes" accent={accent} />
          <div style={{ fontSize: 12, color: TEXT2, lineHeight: 1.7, marginTop: 12, whiteSpace: "pre-wrap" }}>
            {meta.notes || "—"}
          </div>
        </div>

        <div style={{ padding: "24px 40px", display: "flex", justifyContent: "space-between", gap: 16 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <SectionLabel label="Terms & Conditions" accent={accent} />
            <div style={{ fontSize: 12, color: TEXT2, lineHeight: 1.7, marginTop: 12, whiteSpace: "pre-wrap" }}>
              {meta.terms || "—"}
            </div>
          </div>

          {layout.showSignature && (
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, marginTop: 24 }}>
              <div style={{ width: 120, height: 56, border: B, borderRadius: 4, overflow: "hidden", background: WHITE, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {branding.signature.base64 ? (
                  <img src={branding.signature.base64} alt="Signature"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    width={branding.signature.widthPx} height={branding.signature.heightPx}
                  />
                ) : (
                  <span style={{ fontFamily: F.mono, fontSize: 9, color: TEXT3 }}>SIGNATURE</span>
                )}
              </div>
              <div style={{ width: 120, borderTop: `1.5px solid ${BORDER}`, paddingTop: 5, textAlign: "center", fontSize: 10, color: TEXT3, letterSpacing: "0.08em" }}>
                Authorized Signatory
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════
          FOOTER
      ══════════════════════════════════ */}
      <footer
        style={{
          padding: "12px 40px",
          background: THEAD_BG,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: B,
        }}
      >
        <span style={{ fontSize: 10, color: TEXT3 }}>
          Generated using a client-only invoice builder · Print-to-PDF supported
        </span>
        <span style={{ fontFamily: F.mono, fontSize: 10, color: TEXT3 }}>
          {meta.docNo ? `${title} #${meta.docNo}` : title}
        </span>
      </footer>
    </article>
  );
}

/* ═══ Sub-components ═══ */

function PartyInfo({ name, address, city, state, gstin, F }) {
  return (
    <div style={{ fontSize: 13 }}>
      <div style={{ fontWeight: 600, color: TEXT, marginBottom: 6, fontSize: 14 }}>{ld(name)}</div>
      {address && <div style={{ color: TEXT2, lineHeight: 1.65, whiteSpace: "pre-wrap" }}>{address}</div>}
      {(city || state) && (
        <div style={{ color: TEXT2 }}>{[city, state].filter(Boolean).join(", ")}</div>
      )}
      {gstin && (
        <div style={{ marginTop: 8, fontSize: 12 }}>
          <span style={{ color: TEXT3 }}>GSTIN: </span>
          <span style={{ fontFamily: F.mono, fontSize: 11, color: TEXT }}>{ld(gstin)}</span>
        </div>
      )}
    </div>
  );
}

function SectionLabel({ label, accent }) {
  return (
    <div
      style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: "0.18em",
        color: accent,
        textTransform: "uppercase",
        paddingBottom: 8,
        borderBottom: `2px solid ${accent}`,
        display: "inline-block",
      }}
    >
      {label}
    </div>
  );
}

function TRow({ label, value, F, dim }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "5px 0" }}>
      <span style={{ color: dim ? TEXT3 : TEXT2, fontSize: 12 }}>{label}</span>
      <span style={{ fontFamily: F.mono, fontSize: 12, color: dim ? TEXT3 : TEXT, fontWeight: dim ? 400 : 500 }}>{value}</span>
    </div>
  );
}
