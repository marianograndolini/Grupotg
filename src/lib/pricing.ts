export type PieceInput = {
  lengthCm: number;
  widthCm: number;
  quantity: number;
  pricePerM2: number;
};

export type ExtraInput = {
  quantity: number;
  unitPrice: number;
};

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function pieceAreaM2(piece: Pick<PieceInput, "lengthCm" | "widthCm" | "quantity">): number {
  if (piece.lengthCm <= 0 || piece.widthCm <= 0 || piece.quantity <= 0) return 0;
  return (piece.lengthCm / 100) * (piece.widthCm / 100) * piece.quantity;
}

export function pieceSubtotal(piece: PieceInput): number {
  return roundMoney(pieceAreaM2(piece) * piece.pricePerM2);
}

export function extraSubtotal(extra: ExtraInput): number {
  if (extra.quantity <= 0 || extra.unitPrice < 0) return 0;
  return roundMoney(extra.quantity * extra.unitPrice);
}

export function quoteTotals(
  pieces: PieceInput[],
  extras: ExtraInput[],
  taxRate: number | null,
): { areaM2: number; piecesTotal: number; extrasTotal: number; subtotal: number; tax: number; total: number } {
  const areaM2 = pieces.reduce((sum, piece) => sum + pieceAreaM2(piece), 0);
  const piecesTotal = roundMoney(pieces.reduce((sum, piece) => sum + pieceSubtotal(piece), 0));
  const extrasTotal = roundMoney(extras.reduce((sum, extra) => sum + extraSubtotal(extra), 0));
  const subtotal = roundMoney(piecesTotal + extrasTotal);
  const tax = taxRate == null ? 0 : roundMoney(subtotal * taxRate);
  return {
    areaM2,
    piecesTotal,
    extrasTotal,
    subtotal,
    tax,
    total: roundMoney(subtotal + tax),
  };
}

export function salePricePerM2(psp: number, markupPercent: number): number {
  return roundMoney(psp * (1 + markupPercent / 100));
}

export function grossMargin(sale: number, cost: number): { amount: number; percent: number | null } {
  const amount = roundMoney(sale - cost);
  return {
    amount,
    percent: sale === 0 ? null : roundMoney((amount / sale) * 100),
  };
}

export function costInSaleCurrency(
  cost: number,
  costCurrency: "USD" | "ARS",
  saleCurrency: "USD" | "ARS",
  usdRate: number | null,
): number | null {
  if (costCurrency === saleCurrency) return cost;
  if (costCurrency === "USD" && saleCurrency === "ARS") {
    if (usdRate == null || usdRate <= 0) return null;
    return roundMoney(cost * usdRate);
  }
  if (costCurrency === "ARS" && saleCurrency === "USD") {
    if (usdRate == null || usdRate <= 0) return null;
    return roundMoney(cost / usdRate);
  }
  return null;
}

export function formatMoney(value: number, currency: "USD" | "ARS" = "ARS", locale = "es-AR"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatArea(value: number, locale = "es-AR"): string {
  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  }).format(value)} m²`;
}
