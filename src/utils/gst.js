function safeNum(n) {
  const x = Number(n);
  return Number.isFinite(x) ? x : 0;
}

function round2(n) {
  return Math.round((safeNum(n) + Number.EPSILON) * 100) / 100;
}

function normStateCode(code) {
  const s = String(code || "").trim();
  if (!s) return "";
  const digits = s.replace(/\D/g, "");
  return digits.length === 1 ? `0${digits}` : digits.slice(0, 2);
}

function computeSubTotal(items) {
  return round2(
    (items || []).reduce((sum, it) => {
      return sum + safeNum(it.qty) * safeNum(it.rate);
    }, 0)
  );
}

function computeDiscount(subTotal, discount) {
  const type = discount?.type || "none";
  const value = safeNum(discount?.value);
  if (type === "flat") return Math.min(round2(value), subTotal);
  if (type === "percent") return Math.min(round2(subTotal * (value / 100)), subTotal);
  return 0;
}

function computeTaxType({ gstEnabled, sellerStateCode, buyerStateCode }) {
  if (!gstEnabled) return "NONE";
  const s = normStateCode(sellerStateCode);
  const b = normStateCode(buyerStateCode);
  if (!s || !b) return "NONE";
  return s === b ? "CGST_SGST" : "IGST";
}

export function computeTotals({ seller, buyer, items, totals }) {
  const subTotal = computeSubTotal(items);
  const discountAmount = computeDiscount(subTotal, totals.discount);

  const extra = safeNum(totals.extraCharge?.amount);
  const taxableBeforeExtra = Math.max(0, round2(subTotal - discountAmount));
  const taxableValue = round2(taxableBeforeExtra + Math.max(0, extra));

  const taxType = computeTaxType({
    gstEnabled: !!totals.gstEnabled,
    sellerStateCode: seller?.stateCode,
    buyerStateCode: buyer?.stateCode
  });

  if (!totals.gstEnabled || taxType === "NONE") {
    const grandTotalRaw = taxableValue;
    if (totals.rounding === "nearest-rupee") {
      const grandTotal = Math.round(grandTotalRaw);
      const roundOff = round2(grandTotal - grandTotalRaw);
      return {
        subTotal,
        discountAmount,
        taxableValue,
        taxType,
        cgstAmount: 0,
        sgstAmount: 0,
        igstAmount: 0,
        grandTotal,
        roundOff
      };
    }
    return {
      subTotal,
      discountAmount,
      taxableValue,
      taxType,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      grandTotal: round2(grandTotalRaw),
      roundOff: 0
    };
  }

  const bases = (items || []).map((it) => round2(safeNum(it.qty) * safeNum(it.rate)));
  const baseSum = round2(bases.reduce((a, b) => a + b, 0));

  let cgstAmount = 0;
  let sgstAmount = 0;
  let igstAmount = 0;

  for (let i = 0; i < (items || []).length; i++) {
    const base = bases[i];
    const rate = Math.max(0, safeNum(items[i]?.gstRate));
    const share = baseSum > 0 ? base / baseSum : 0;
    const itemDiscount = round2(discountAmount * share);
    const itemTaxable = Math.max(0, round2(base - itemDiscount));
    const itemTax = round2(itemTaxable * (rate / 100));

    if (taxType === "CGST_SGST") {
      const half = round2(itemTax / 2);
      cgstAmount += half;
      sgstAmount += round2(itemTax - half);
    } else {
      igstAmount += itemTax;
    }
  }

  if (extra > 0 && baseSum > 0) {
    const weightedRate = round2(
      (items || []).reduce((sum, it, idx) => sum + bases[idx] * Math.max(0, safeNum(it.gstRate)), 0) / baseSum
    );
    const extraTax = round2(extra * (weightedRate / 100));
    if (taxType === "CGST_SGST") {
      const half = round2(extraTax / 2);
      cgstAmount += half;
      sgstAmount += round2(extraTax - half);
    } else {
      igstAmount += extraTax;
    }
  }

  cgstAmount = round2(cgstAmount);
  sgstAmount = round2(sgstAmount);
  igstAmount = round2(igstAmount);

  const totalTax = round2(cgstAmount + sgstAmount + igstAmount);
  const grandTotalRaw = round2(taxableValue + totalTax);

  if (totals.rounding === "nearest-rupee") {
    const grandTotal = Math.round(grandTotalRaw);
    const roundOff = round2(grandTotal - grandTotalRaw);
    return {
      subTotal,
      discountAmount,
      taxableValue,
      taxType,
      cgstAmount,
      sgstAmount,
      igstAmount,
      grandTotal,
      roundOff
    };
  }

  return {
    subTotal,
    discountAmount,
    taxableValue,
    taxType,
    cgstAmount,
    sgstAmount,
    igstAmount,
    grandTotal: round2(grandTotalRaw),
    roundOff: 0
  };
}
