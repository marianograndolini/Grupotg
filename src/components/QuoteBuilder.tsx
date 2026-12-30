"use client";

import { useEffect, useMemo, useState } from "react";
import {
  activeExtras,
  activeProducts,
  company,
  unitLabels,
  type ExtraDefinition,
  type MarbleProduct,
} from "@/data/catalog";
import type { SessionUser } from "@/lib/auth";
import {
  extraSubtotal,
  formatArea,
  formatMoney,
  pieceAreaM2,
  pieceSubtotal,
  quoteTotals,
} from "@/lib/pricing";
import { LogoSlot } from "./LogoSlot";

type PieceDraft = {
  id: string;
  productId: string;
  name: string;
  material: string;
  lengthCm: string;
  widthCm: string;
  quantity: string;
  pricePerM2: string;
};

type ExtraDraft = {
  id: string;
  selected: boolean;
  quantity: string;
  unitPrice: string;
};

function newId(): string {
  return crypto.randomUUID();
}

function emptyPiece(product?: MarbleProduct): PieceDraft {
  return {
    id: newId(),
    productId: product?.id ?? "",
    name: product?.name ?? "",
    material: product?.material ?? "",
    lengthCm: "",
    widthCm: "",
    quantity: "1",
    pricePerM2: product?.pricePerM2 != null ? String(product.pricePerM2) : "",
  };
}

function initialExtras(extras: ExtraDefinition[]): ExtraDraft[] {
  return extras.map((extra) => ({
    id: extra.id,
    selected: false,
    quantity: extra.unit === "fijo" ? "1" : "",
    unitPrice: extra.unitPrice != null ? String(extra.unitPrice) : "",
  }));
}

function toNumber(value: string): number {
  const parsed = Number(value.replace(",", "."));
  return Number.isFinite(parsed) ? parsed : 0;
}

function freshQuoteNumber(): string {
  const stamp = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Argentina/Buenos_Aires",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replaceAll("-", "");
  return `TG-${stamp}-${Math.floor(Math.random() * 900 + 100)}`;
}

function todayLabel(): string {
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export function QuoteBuilder({ user }: { user: SessionUser }) {
  const products = activeProducts();
  const extras = activeExtras();
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [site, setSite] = useState("");
  const [notes, setNotes] = useState("");
  const [pieces, setPieces] = useState<PieceDraft[]>([emptyPiece(products[0])]);
  const [extraDrafts, setExtraDrafts] = useState<ExtraDraft[]>(() => initialExtras(extras));
  const [quoteNumber, setQuoteNumber] = useState("");
  const [draftReady, setDraftReady] = useState(false);
  const draftKey = `tg_quote_draft_${user.id}`;

  useEffect(() => {
    const raw = sessionStorage.getItem(draftKey);
    if (raw) {
      try {
        const draft = JSON.parse(raw) as {
          clientName?: string;
          clientPhone?: string;
          site?: string;
          notes?: string;
          pieces?: PieceDraft[];
          extraDrafts?: ExtraDraft[];
          quoteNumber?: string;
        };
        if (draft.clientName) setClientName(draft.clientName);
        if (draft.clientPhone) setClientPhone(draft.clientPhone);
        if (draft.site) setSite(draft.site);
        if (draft.notes) setNotes(draft.notes);
        if (draft.pieces?.length) setPieces(draft.pieces);
        if (draft.extraDrafts?.length) setExtraDrafts(draft.extraDrafts);
        if (draft.quoteNumber) setQuoteNumber(draft.quoteNumber);
      } catch {
        sessionStorage.removeItem(draftKey);
      }
    }
    setQuoteNumber((current) => current || freshQuoteNumber());
    setDraftReady(true);
  }, [draftKey]);

  useEffect(() => {
    if (!draftReady || !quoteNumber) return;
    sessionStorage.setItem(
      draftKey,
      JSON.stringify({ clientName, clientPhone, site, notes, pieces, extraDrafts, quoteNumber }),
    );
  }, [draftReady, draftKey, clientName, clientPhone, site, notes, pieces, extraDrafts, quoteNumber]);

  const computedPieces = pieces.map((piece) => ({
    ...piece,
    length: toNumber(piece.lengthCm),
    width: toNumber(piece.widthCm),
    qty: toNumber(piece.quantity),
    price: toNumber(piece.pricePerM2),
  }));

  const selectedExtras = extras
    .map((extra) => {
      const draft = extraDrafts.find((item) => item.id === extra.id);
      return {
        extra,
        quantity: toNumber(draft?.quantity ?? ""),
        unitPrice: toNumber(draft?.unitPrice ?? ""),
        selected: Boolean(draft?.selected),
      };
    })
    .filter((item) => item.selected);

  const totals = useMemo(
    () =>
      quoteTotals(
        computedPieces.map((piece) => ({
          lengthCm: piece.length,
          widthCm: piece.width,
          quantity: piece.qty,
          pricePerM2: piece.price,
        })),
        selectedExtras.map((item) => ({ quantity: item.quantity, unitPrice: item.unitPrice })),
        company.taxRate,
      ),
    [computedPieces, selectedExtras],
  );

  function updatePiece(id: string, patch: Partial<PieceDraft>) {
    setPieces((current) => current.map((piece) => (piece.id === id ? { ...piece, ...patch } : piece)));
  }

  function chooseProduct(id: string, productId: string) {
    const product = products.find((item) => item.id === productId);
    updatePiece(id, {
      productId,
      name: product?.name ?? "",
      material: product?.material ?? "",
      pricePerM2: product?.pricePerM2 != null ? String(product.pricePerM2) : "",
    });
  }

  function downloadQuote() {
    const sheet = document.getElementById("presupuesto");
    if (!sheet) return;
    const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${quoteNumber}</title>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700&family=Work+Sans:wght@400;500&display=swap">
      <style>
        body{font-family:"Work Sans",sans-serif;color:#1d1e20;margin:32px}
        table{width:100%;border-collapse:collapse;margin-top:16px}
        th,td{border-bottom:1px solid #e5e7eb;text-align:left;padding:8px 4px;font-family:"Work Sans",sans-serif;font-size:14px}
        .brand-mark-quote{font-family:Archivo,sans-serif;font-weight:700;font-size:40px;line-height:1}
        .brand-mark-quote span{display:block;margin-top:6px;font-size:14px}
        .font-serif{font-family:Archivo,sans-serif}
      </style></head><body>${sheet.innerHTML}</body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${quoteNumber}.html`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <section className="no-print grid gap-5">
        {products.length === 0 ? (
          <p className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm text-[var(--muted)]">
            El catálogo oficial todavía no está cargado. Mientras tanto podés cotizar cada pieza con nombre, material y
            precio por metro cuadrado.
          </p>
        ) : null}

        <div className="rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-5">
          <h2 className="font-serif text-2xl">Cliente</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Field label="Nombre" value={clientName} onChange={setClientName} />
            <Field label="Teléfono" value={clientPhone} onChange={setClientPhone} />
            <div className="sm:col-span-2">
              <Field label="Obra o dirección" value={site} onChange={setSite} />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-2xl">Piezas</h2>
            <button
              type="button"
              className="text-sm text-[var(--bronze-dark)]"
              onClick={() => setPieces((current) => [...current, emptyPiece(products[0])])}
            >
              Agregar pieza
            </button>
          </div>
          <div className="mt-4 grid gap-4">
            {pieces.map((piece, index) => (
              <div key={piece.id} className="rounded-2xl border border-[var(--line)] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm text-[var(--muted)]">Pieza {index + 1}</p>
                  {pieces.length > 1 ? (
                    <button
                      type="button"
                      className="text-sm text-[var(--bronze-dark)]"
                      onClick={() => setPieces((current) => current.filter((item) => item.id !== piece.id))}
                    >
                      Quitar
                    </button>
                  ) : null}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {products.length > 0 ? (
                    <label className="grid gap-1 text-sm sm:col-span-2">
                      Producto
                      <select
                        value={piece.productId}
                        onChange={(event) => chooseProduct(piece.id, event.target.value)}
                        className="rounded-xl border border-[var(--line)] bg-white px-3 py-2"
                      >
                        <option value="">Elegir del catálogo</option>
                        {products.map((product) => (
                          <option key={product.id} value={product.id}>
                            {product.name} · {product.material}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : null}
                  <Field label="Nombre" value={piece.name} onChange={(value) => updatePiece(piece.id, { name: value })} />
                  <Field
                    label="Material"
                    value={piece.material}
                    onChange={(value) => updatePiece(piece.id, { material: value })}
                  />
                  <Field
                    label="Largo (cm)"
                    value={piece.lengthCm}
                    onChange={(value) => updatePiece(piece.id, { lengthCm: value })}
                  />
                  <Field
                    label="Ancho (cm)"
                    value={piece.widthCm}
                    onChange={(value) => updatePiece(piece.id, { widthCm: value })}
                  />
                  <Field
                    label="Cantidad"
                    value={piece.quantity}
                    onChange={(value) => updatePiece(piece.id, { quantity: value })}
                  />
                  <Field
                    label="Precio por m²"
                    value={piece.pricePerM2}
                    onChange={(value) => updatePiece(piece.id, { pricePerM2: value })}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-5">
          <h2 className="font-serif text-2xl">Extras</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Envío, ingletados, traforos y cualquier adicional que se sume después al catálogo.
          </p>
          <div className="mt-4 grid gap-3">
            {extras.map((extra) => {
              const draft = extraDrafts.find((item) => item.id === extra.id);
              return (
                <div key={extra.id} className="rounded-2xl border border-[var(--line)] p-4">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={Boolean(draft?.selected)}
                      onChange={(event) =>
                        setExtraDrafts((current) =>
                          current.map((item) =>
                            item.id === extra.id ? { ...item, selected: event.target.checked } : item,
                          ),
                        )
                      }
                    />
                    <span>
                      <span className="block font-medium">{extra.name}</span>
                      <span className="text-sm text-[var(--muted)]">
                        {extra.hint} Unidad: {unitLabels[extra.unit]}.
                        {extra.unitPrice == null ? " El precio se carga en este presupuesto." : ""}
                      </span>
                    </span>
                  </label>
                  {draft?.selected ? (
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <Field
                        label={`Cantidad (${unitLabels[extra.unit]})`}
                        value={draft.quantity}
                        onChange={(value) =>
                          setExtraDrafts((current) =>
                            current.map((item) => (item.id === extra.id ? { ...item, quantity: value } : item)),
                          )
                        }
                      />
                      <Field
                        label="Precio unitario"
                        value={draft.unitPrice}
                        onChange={(value) =>
                          setExtraDrafts((current) =>
                            current.map((item) => (item.id === extra.id ? { ...item, unitPrice: value } : item)),
                          )
                        }
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <label className="grid gap-2 rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-5 text-sm">
          Notas
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={3}
            className="rounded-xl border border-[var(--line)] bg-white px-3 py-2"
          />
        </label>
      </section>

      <section>
        <div className="no-print mb-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-[var(--ink)] px-4 py-2 text-white"
          >
            Imprimir o guardar PDF
          </button>
          <button
            type="button"
            onClick={downloadQuote}
            className="rounded-xl border border-[var(--line)] bg-white px-4 py-2"
          >
            Descargar presupuesto
          </button>
        </div>

        <article
          id="presupuesto"
          className="print-sheet rounded-3xl border border-[var(--line)] bg-white p-6 shadow-[0_16px_40px_rgba(50,36,20,0.06)]"
        >
          <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
            <LogoSlot variant="quote" />
            <div className="text-right text-sm">
              <p className="font-medium">Presupuesto</p>
              <p>{quoteNumber}</p>
              <p className="text-[var(--muted)]">{todayLabel()}</p>
            </div>
          </div>

          <div className="mt-4 grid gap-1 text-sm">
            <p>
              <span className="text-[var(--muted)]">Cliente: </span>
              {clientName || "—"}
            </p>
            <p>
              <span className="text-[var(--muted)]">Teléfono: </span>
              {clientPhone || "—"}
            </p>
            <p>
              <span className="text-[var(--muted)]">Obra: </span>
              {site || "—"}
            </p>
            <p>
              <span className="text-[var(--muted)]">Elaborado por: </span>
              {user.firstName} {user.lastName} · {user.phone} · {user.email}
            </p>
            <p>
              <span className="text-[var(--muted)]">Validez: </span>
              {company.quoteValidityDays} días
            </p>
          </div>

          <table className="mt-5 w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--line)] text-left text-[var(--muted)]">
                <th className="py-2 font-medium">Pieza</th>
                <th className="py-2 font-medium">Medida</th>
                <th className="py-2 font-medium">m²</th>
                <th className="py-2 text-right font-medium">Importe</th>
              </tr>
            </thead>
            <tbody>
              {computedPieces.map((piece) => (
                <tr key={piece.id} className="border-b border-[var(--line)]">
                  <td className="py-2">
                    {piece.name || "Pieza"}
                    <span className="block text-[var(--muted)]">{piece.material || "Material a definir"}</span>
                  </td>
                  <td className="py-2">
                    {piece.length || 0} × {piece.width || 0} cm · {piece.qty || 0} u.
                  </td>
                  <td className="py-2">
                    {formatArea(pieceAreaM2({ lengthCm: piece.length, widthCm: piece.width, quantity: piece.qty }))}
                  </td>
                  <td className="py-2 text-right">
                    {formatMoney(
                      pieceSubtotal({
                        lengthCm: piece.length,
                        widthCm: piece.width,
                        quantity: piece.qty,
                        pricePerM2: piece.price,
                      }),
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {selectedExtras.length > 0 ? (
            <table className="mt-5 w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--line)] text-left text-[var(--muted)]">
                  <th className="py-2 font-medium">Extra</th>
                  <th className="py-2 font-medium">Cantidad</th>
                  <th className="py-2 text-right font-medium">Importe</th>
                </tr>
              </thead>
              <tbody>
                {selectedExtras.map((item) => (
                  <tr key={item.extra.id} className="border-b border-[var(--line)]">
                    <td className="py-2">{item.extra.name}</td>
                    <td className="py-2">
                      {item.quantity} {unitLabels[item.extra.unit]}
                    </td>
                    <td className="py-2 text-right">
                      {formatMoney(extraSubtotal({ quantity: item.quantity, unitPrice: item.unitPrice }))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}

          <div className="mt-5 grid gap-1 text-sm">
            <p className="flex justify-between">
              <span>Superficie</span>
              <span>{formatArea(totals.areaM2)}</span>
            </p>
            <p className="flex justify-between">
              <span>Materiales</span>
              <span>{formatMoney(totals.piecesTotal)}</span>
            </p>
            <p className="flex justify-between">
              <span>Extras</span>
              <span>{formatMoney(totals.extrasTotal)}</span>
            </p>
            {company.taxRate != null ? (
              <p className="flex justify-between">
                <span>{company.taxLabel}</span>
                <span>{formatMoney(totals.tax)}</span>
              </p>
            ) : null}
            <p className="mt-2 flex justify-between border-t border-[var(--line)] pt-2 font-serif text-2xl">
              <span>Total</span>
              <span>{formatMoney(totals.total)}</span>
            </p>
            {company.taxRate == null ? (
              <p className="text-[var(--muted)]">Importes en pesos. La condición de IVA se confirma al emitir.</p>
            ) : null}
          </div>

          {notes ? <p className="mt-4 text-sm">{notes}</p> : null}
        </article>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1 text-sm">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-[var(--line)] bg-white px-3 py-2 outline-none focus:border-[var(--bronze)]"
      />
    </label>
  );
}
