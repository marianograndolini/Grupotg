import assert from "node:assert/strict";
import test from "node:test";
import { extraSubtotal, pieceAreaM2, pieceSubtotal, quoteTotals } from "./pricing.ts";

test("calcula metros cuadrados de una pieza", () => {
  const area = pieceAreaM2({ lengthCm: 200, widthCm: 60, quantity: 2 });
  assert.equal(area, 2.4);
});

test("cotiza la pieza por metro cuadrado", () => {
  const subtotal = pieceSubtotal({
    lengthCm: 100,
    widthCm: 50,
    quantity: 1,
    pricePerM2: 10000,
  });
  assert.equal(subtotal, 5000);
});

test("suma extras y deja el total sin impuesto cuando no hay alícuota", () => {
  const totals = quoteTotals(
    [{ lengthCm: 100, widthCm: 100, quantity: 1, pricePerM2: 20000 }],
    [{ quantity: 2, unitPrice: 1500 }],
    null,
  );
  assert.equal(totals.areaM2, 1);
  assert.equal(totals.piecesTotal, 20000);
  assert.equal(totals.extrasTotal, 3000);
  assert.equal(extraSubtotal({ quantity: 2, unitPrice: 1500 }), 3000);
  assert.equal(totals.tax, 0);
  assert.equal(totals.total, 23000);
});
