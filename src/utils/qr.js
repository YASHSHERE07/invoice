import QRCode from "qrcode";

export function buildUpiUri({ vpa, payeeName, amount, note }) {
  const params = new URLSearchParams();
  if (vpa) params.set("pa", vpa);
  if (payeeName) params.set("pn", payeeName);
  if (Number(amount) > 0) params.set("am", String(Number(amount).toFixed(2)));
  params.set("cu", "INR");
  if (note) params.set("tn", note);

  return `upi://pay?${params.toString()}`;
}

export async function generateQrDataUrl(data, { size = 180, errorCorrection = "M" } = {}) {
  if (!data) return "";
  return QRCode.toDataURL(data, {
    width: size,
    margin: 1,
    errorCorrectionLevel: errorCorrection
  });
}
