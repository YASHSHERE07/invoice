import { useMemo, useEffect } from "react";
import useSettingsStore from "../../store/useSettingsStore.js";
import useInvoiceStore from "../../store/useInvoiceStore.js";
import useTemplateStore from "../../store/useTemplateStore.js";
import { formatDate } from "../../utils/formatDate.js";

/* ── Google Fonts: Syne (brutalist display) + JetBrains Mono + Inter ── */
if (typeof document !== "undefined" && !document.getElementById("inv-fonts-v2")) {
  const l = document.createElement("link");
  l.id = "inv-fonts-v2";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=JetBrains+Mono:wght@300;400;500&family=Inter:wght@300;400;500;600&display=swap";
  document.head.appendChild(l);
}

/* ── helpers ── */
function clampText(text = "", max = 120) {
  const t = String(text || "");
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}
function ld(s) {
  const t = (s || "").trim();
  return t || "—";
}
function fmtMoney(amount, currency = "INR", locale = "en-IN") {
  const n = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 2 }).format(n);
  } catch { return `${n.toFixed(2)}`; }
}

const BG      = "#0F0F0F";
const SURFACE = "#171717";
const BORDER  = "rgba(255,255,255,0.08)";
const TEXT    = "#F0F0EC";
const DIM     = "#666";
const DIMMER  = "#333";

export default function InvoicePaperDark() {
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
  const secondaryDateLabel = docType === "invoice" ? "Due date"   : "Valid until";
  const secondaryDateValue = docType === "invoice" ? meta.dueDate : meta.validUntil;

  /* Use accent or fall back to electric lime */
  const accent = branding.accentHex && branding.accentHex !== "#111827" ? branding.accentHex : "#C8F135";

  const effectiveTaxLabel = useMemo(() => {
    if (!totals.gstEnabled) return "GST OFF";
    if (totals.computed.taxType === "CGST_SGST") return "CGST+SGST";
    if (totals.computed.taxType === "IGST") return "IGST";
    return "GST⚠";
  }, [totals.gstEnabled, totals.computed.taxType]);

  const F = {
    display : "Syne, system-ui, sans-serif",
    mono    : "'JetBrains Mono', monospace",
    body    : "Inter, system-ui, sans-serif",
  };

  return (
    <article
      style={{
        fontFamily: F.body,
        background: BG,
        color: TEXT,
        maxWidth: 980,
        margin: "0 auto",
        boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
        position: "relative",
        overflow: "hidden",
      }}
    >

      {/* ══ HERO HEADER ══ */}
      <header style={{ position: "relative", borderBottom: `1px solid ${BORDER}` }}>

        {/* Watermark doc number */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            right: -10,
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: F.display,
            fontWeight: 800,
            fontSize: 110,
            color: "rgba(255,255,255,0.025)",
            letterSpacing: "-0.06em",
            pointerEvents: "none",
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          {meta.docNo || "000"}
        </div>

        <div style={{ padding: "40px 48px 36px", position: "relative", zIndex: 1 }}>

          {/* top bar: badge + dates */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  fontFamily: F.display,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.22em",
                  color: BG,
                  background: accent,
                  padding: "6px 14px",
                  borderRadius: 4,
                }}
              >
                {title}
              </span>
              <span style={{ fontFamily: F.mono, fontSize: 12, color: DIM, letterSpacing: "0.06em" }}>
                #{ld(meta.docNo)}
              </span>
            </div>

            <div style={{ display: "flex", gap: 24 }}>
              {[
                { label: "Issued",           value: formatDate(meta.issueDate, locale) },
                { label: secondaryDateLabel, value: formatDate(secondaryDateValue, locale) },
              ].map(({ label, value }) => (
                <div key={label} style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: F.mono, fontSize: 9, color: DIM, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>
                    {label}
                  </div>
                  <div style={{ fontFamily: F.mono, fontSize: 13, color: TEXT }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Company name + tagline + logo */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 20 }}>
            <div>
              <div
                style={{
                  fontFamily: F.display,
                  fontSize: 48,
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  color: TEXT,
                }}
              >
                {clampText(ld(seller.name), 30)}
              </div>
              {branding.businessTagline && (
                <div style={{ fontFamily: F.body, fontSize: 12, color: DIM, marginTop: 8, fontWeight: 300 }}>
                  {clampText(branding.businessTagline, 70)}
                </div>
              )}
            </div>

            {layout.showLogo && (
              <div
                style={{
                  flexShrink: 0, width: 64, height: 64, borderRadius: 12, overflow: "hidden",
                  border: `1px solid ${BORDER}`, background: SURFACE,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                {branding.logo.base64 ? (
                  <img src={branding.logo.base64} alt="Logo"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    width={branding.logo.widthPx} height={branding.logo.heightPx}
                  />
                ) : (
                  <span style={{ fontFamily: F.mono, fontSize: 9, color: "#444", letterSpacing: "0.1em" }}>LOGO</span>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ══ PARTIES ══ */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: `1px solid ${BORDER}` }}>
        <PartyBlock title="Billed from" name={seller.name} address={seller.address}
          city={seller.city} state={seller.state}
          gstin={layout.showGstinFields ? seller.gstin : null}
          accent={accent} F={F}
        />
        <PartyBlock title="Billed to" name={buyer.name} address={buyer.address}
          city={buyer.city} state={buyer.state}
          gstin={layout.showGstinFields ? buyer.gstin : null}
          accent={accent} F={F} borderLeft={`1px solid ${BORDER}`}
        />
      </section>

      {/* ══ ITEMS ══ */}
      <section style={{ borderBottom: `1px solid ${BORDER}` }}>
        <div
          style={{
            display: "grid", gridTemplateColumns: "1fr 88px 130px 140px",
            padding: "12px 48px", borderBottom: `1px solid ${BORDER}`, background: SURFACE,
          }}
        >
          {["Description", "Qty", "Unit price", "Total"].map((h, i) => (
            <div key={h} style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: "0.22em", color: DIM, textAlign: i > 0 ? "right" : "left" }}>
              {h.toUpperCase()}
            </div>
          ))}
        </div>

        {items.length === 0 ? (
          <div style={{ padding: "56px 48px", textAlign: "center" }}>
            <div style={{ fontFamily: F.display, fontSize: 14, color: DIMMER, fontWeight: 700, letterSpacing: "0.04em" }}>
              NO LINE ITEMS
            </div>
            <div style={{ fontFamily: F.mono, fontSize: 10, color: "#2A2A2A", marginTop: 8, letterSpacing: "0.12em" }}>
              ADD ITEMS TO BEGIN
            </div>
          </div>
        ) : (
          items.map((it, idx) => {
            const amount = (Number(it.qty) || 0) * (Number(it.rate) || 0);
            return (
              <div key={it.id} style={{
                display: "grid", gridTemplateColumns: "1fr 88px 130px 140px",
                padding: "18px 48px", alignItems: "start",
                borderBottom: idx < items.length - 1 ? `1px solid ${BORDER}` : "none",
              }}>
                <div>
                  <div style={{ fontFamily: F.body, fontSize: 13, fontWeight: 500, color: TEXT, letterSpacing: "-0.01em" }}>
                    {ld(it.name)}
                  </div>
                  {layout.showItemDescription && it.description && (
                    <div style={{ fontFamily: F.body, fontSize: 11, color: DIM, marginTop: 5, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>
                      {clampText(it.description, 160)}
                    </div>
                  )}
                  {totals.gstEnabled && (
                    <span style={{
                      display: "inline-block", marginTop: 8, fontFamily: F.mono, fontSize: 9, letterSpacing: "0.14em",
                      color: accent, border: `1px solid ${accent}44`, padding: "2px 7px", borderRadius: 3,
                    }}>
                      GST {Number(it.gstRate || 0)}%
                    </span>
                  )}
                </div>
                <div style={{ fontFamily: F.mono, fontSize: 12, color: DIM, textAlign: "right" }}>
                  {(Number(it.qty) || 0)} {it.unit || ""}
                </div>
                <div style={{ fontFamily: F.mono, fontSize: 12, color: DIM, textAlign: "right" }}>
                  {fmtMoney(Number(it.rate) || 0, currencyCode, locale)}
                </div>
                <div style={{ fontFamily: F.mono, fontSize: 14, fontWeight: 500, color: TEXT, textAlign: "right" }}>
                  {fmtMoney(amount, currencyCode, locale)}
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* ══ BOTTOM BENTO ══ */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "auto auto" }}>

        {/* Summary */}
        <div style={{ padding: "36px 48px", borderRight: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
            <div style={{ fontFamily: F.display, fontSize: 18, fontWeight: 700, color: TEXT, letterSpacing: "-0.02em" }}>
              Summary
            </div>
            <span style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: "0.18em", color: accent, border: `1px solid ${accent}55`, padding: "3px 9px", borderRadius: 3 }}>
              {effectiveTaxLabel}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <SRow label="Subtotal" value={fmtMoney(totals.computed.subTotal, currencyCode, locale)} F={F} />
            {totals.discount.type !== "none" && (
              <SRow label="Discount" value={`− ${fmtMoney(totals.computed.discountAmount, currencyCode, locale)}`} F={F} dim />
            )}
            {totals.extraCharge.amount > 0 && (
              <SRow label={totals.extraCharge.label} value={fmtMoney(totals.extraCharge.amount, currencyCode, locale)} F={F} />
            )}
            <div style={{ height: 1, background: BORDER, margin: "14px 0" }} />
            <SRow label="Taxable" value={fmtMoney(totals.computed.taxableValue, currencyCode, locale)} F={F} />
            {totals.gstEnabled && (
              totals.computed.taxType === "CGST_SGST" ? (
                <>
                  <SRow label="CGST" value={fmtMoney(totals.computed.cgstAmount, currencyCode, locale)} F={F} dim />
                  <SRow label="SGST" value={fmtMoney(totals.computed.sgstAmount, currencyCode, locale)} F={F} dim />
                </>
              ) : totals.computed.taxType === "IGST" ? (
                <SRow label="IGST" value={fmtMoney(totals.computed.igstAmount, currencyCode, locale)} F={F} dim />
              ) : (
                <div style={{ background: "#1C1400", border: "1px solid #5A3E00", borderRadius: 6, padding: "10px 14px", fontFamily: F.body, fontSize: 11, color: "#D4930A", lineHeight: 1.5, marginTop: 8 }}>
                  Add state codes to resolve CGST/SGST vs IGST.
                </div>
              )
            )}
            <div style={{ height: 1, background: BORDER, margin: "14px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 4 }}>
              <span style={{ fontFamily: F.body, fontSize: 13, fontWeight: 500, color: TEXT }}>Grand total</span>
              <span style={{ fontFamily: F.display, fontSize: 28, fontWeight: 800, color: accent, letterSpacing: "-0.03em", lineHeight: 1 }}>
                {fmtMoney(totals.computed.grandTotal, currencyCode, locale)}
              </span>
            </div>
            {Math.abs(totals.computed.roundOff || 0) > 0.0001 && (
              <SRow label="Round off" value={fmtMoney(totals.computed.roundOff, currencyCode, locale)} F={F} dim />
            )}
          </div>
        </div>

        {/* Payment */}
        <div style={{ padding: "36px 48px", borderBottom: `1px solid ${BORDER}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
            <div style={{ fontFamily: F.display, fontSize: 18, fontWeight: 700, color: TEXT, letterSpacing: "-0.02em" }}>
              Payment
            </div>
            <div style={{ background: "#fff", borderRadius: 8, padding: 5, width: 80, height: 80, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {layout.showPayment && payment.upiEnabled && payment.qr.dataUrl ? (
                <img src={payment.qr.dataUrl} alt="UPI QR"
                  style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: 4 }}
                  width={payment.qr.size} height={payment.qr.size}
                />
              ) : (
                <span style={{ fontFamily: F.mono, fontSize: 8, color: "#CCC", letterSpacing: "0.1em" }}>QR</span>
              )}
            </div>
          </div>
          {layout.showPayment && payment.upiEnabled ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { k: "VPA",    v: ld(payment.upi.vpa) },
                { k: "PAYEE",  v: ld(payment.upi.payeeName) },
                { k: "AMOUNT", v: payment.upi.amountMode === "manual" ? fmtMoney(payment.upi.manualAmount, currencyCode, locale) : fmtMoney(totals.computed.grandTotal, currencyCode, locale) },
              ].map(({ k, v }) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: F.mono, fontSize: 9, color: "#444", letterSpacing: "0.2em" }}>{k}</span>
                  <span style={{ fontFamily: F.mono, fontSize: 11, color: TEXT }}>{v}</span>
                </div>
              ))}
              {payment.upi.note && (
                <div style={{ marginTop: 6, background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 6, padding: "10px 14px", fontFamily: F.body, fontSize: 11, color: DIM, lineHeight: 1.55 }}>
                  {clampText(payment.upi.note, 90)}
                </div>
              )}
            </div>
          ) : (
            <div style={{ fontFamily: F.mono, fontSize: 10, color: DIMMER, letterSpacing: "0.14em" }}>PAYMENT SECTION HIDDEN</div>
          )}
        </div>

        {/* Notes */}
        <div style={{ padding: "28px 48px", borderRight: `1px solid ${BORDER}` }}>
          <div style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: "0.24em", color: DIM, marginBottom: 14 }}>NOTES</div>
          <div style={{ fontFamily: F.body, fontSize: 12, color: DIM, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{meta.notes || "—"}</div>
        </div>

        {/* Terms + sig */}
        <div style={{ padding: "28px 48px", display: "flex", justifyContent: "space-between", gap: 16 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: "0.24em", color: DIM, marginBottom: 14 }}>TERMS</div>
            <div style={{ fontFamily: F.body, fontSize: 12, color: DIM, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{meta.terms || "—"}</div>
          </div>
          {layout.showSignature && (
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ width: 120, height: 60, border: `1px solid ${BORDER}`, borderRadius: 8, overflow: "hidden", background: SURFACE, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {branding.signature.base64 ? (
                  <img src={branding.signature.base64} alt="Signature"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    width={branding.signature.widthPx} height={branding.signature.heightPx}
                  />
                ) : (
                  <span style={{ fontFamily: F.mono, fontSize: 9, color: "#333", letterSpacing: "0.1em" }}>SIGN</span>
                )}
              </div>
              <span style={{ fontFamily: F.mono, fontSize: 8, color: "#333", letterSpacing: "0.2em" }}>AUTHORIZED</span>
            </div>
          )}
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ padding: "16px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${BORDER}` }}>
        <span style={{ fontFamily: F.mono, fontSize: 9, color: "#2A2A2A", letterSpacing: "0.16em" }}>
          CLIENT-ONLY · PRINT-TO-PDF
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
          <span style={{ fontFamily: F.mono, fontSize: 9, color: DIM, letterSpacing: "0.14em" }}>
            {meta.docNo ? `#${meta.docNo}` : ""}
          </span>
        </div>
      </footer>
    </article>
  );
}

/* ═══ Sub-components ═══ */

function PartyBlock({ title, name, address, city, state, gstin,  F, borderLeft }) {
  return (
    <div style={{ padding: "28px 48px", borderLeft }}>
      <div style={{ fontFamily: F.mono, fontSize: 9, letterSpacing: "0.24em", color: "#555", marginBottom: 16, textTransform: "uppercase" }}>
        {title}
      </div>
      <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 700, color: "#E8E8E4", letterSpacing: "-0.01em", marginBottom: 10 }}>
        {ld(name)}
      </div>
      <div style={{ fontFamily: F.body, fontSize: 12, color: "#666", lineHeight: 1.65, whiteSpace: "pre-wrap" }}>{ld(address)}</div>
      {(city || state) && (
        <div style={{ fontFamily: F.body, fontSize: 12, color: "#555", marginTop: 4 }}>
          {city ? `${city}${state ? ", " : ""}` : ""}{state || ""}
        </div>
      )}
      {gstin && (
        <div style={{ marginTop: 14, display: "inline-flex", alignItems: "center", gap: 10, fontFamily: F.mono, fontSize: 10, border: `1px solid rgba(255,255,255,0.08)`, borderRadius: 4, padding: "4px 12px", color: "#777" }}>
          <span style={{ color: "#AAA", fontWeight: 500 }}>GSTIN</span>{ld(gstin)}
        </div>
      )}
    </div>
  );
}

function SRow({ label, value, F, dim }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "5px 0" }}>
      <span style={{ fontFamily: F.body, fontSize: 12, color: dim ? "#444" : "#888" }}>{label}</span>
      <span style={{ fontFamily: F.mono, fontSize: 12, color: dim ? "#444" : "#BBB" }}>{value}</span>
    </div>
  );
}
