/**
 * Catálogo y datos de empresa de Grupo TG.
 *
 * Puntos de extensión:
 * - Logo: el sitio usa dos marcas tipográficas, no un archivo de imagen.
 *   Encabezado: "GRUPO TG" en Montserrat. Presupuesto: "GRUPO TG" en Archivo, con "Lusso accessibile."
 * - Productos: `src/data/products.ts` carga la lista de octubre 2026, agrupada,
 *   con costo de marmolería, costo CMM y PSP.
 * - Extras: agregar filas en `extras`. Envío, ingletado y traforo ya están definidos.
 *   Si `unitPrice` es null, quien cotiza carga el precio en el presupuesto.
 */

import { catalogProducts, type CatalogProduct } from "./products";

export type { CatalogProduct, Currency, PriceVariant } from "./products";
export { catalogProducts };

export type ExtraUnit = "m2" | "ml" | "unidad" | "viaje" | "fijo";
export type CostBasis = "marmoleria" | "cmm";
export type SlabTier = "extra" | "estandar" | "comercial" | "oferta";

export const defaultMarkupPercent = 15;

export type ExtraDefinition = {
  id: string;
  name: string;
  unit: ExtraUnit;
  /** Precio por unidad. null = se carga al cotizar. */
  unitPrice: number | null;
  hint: string;
  active: boolean;
};

export const company = {
  name: "Grupo TG",
  wordmark: "GRUPO TG",
  tagline: "Lusso accessibile.",
  logoAlt: "Grupo TG",
  currency: "ARS",
  locale: "es-AR",
  /** Alícuota de IVA. null = el presupuesto no calcula impuesto. */
  taxRate: null as number | null,
  taxLabel: "IVA",
  quoteValidityDays: 15,
};

export const products: CatalogProduct[] = catalogProducts;

export const extras: ExtraDefinition[] = [
  {
    id: "envio",
    name: "Envío",
    unit: "viaje",
    unitPrice: null,
    hint: "Traslado a obra o punto de entrega.",
    active: true,
  },
  {
    id: "ingletado",
    name: "Ingletado",
    unit: "ml",
    unitPrice: null,
    hint: "Metros lineales de corte a inglete.",
    active: true,
  },
  {
    id: "traforo",
    name: "Traforo",
    unit: "unidad",
    unitPrice: null,
    hint: "Calado para bacha, anafe u otro elemento.",
    active: true,
  },
];

export const unitLabels: Record<ExtraUnit, string> = {
  m2: "m²",
  ml: "ml",
  unidad: "unidad",
  viaje: "viaje",
  fijo: "fijo",
};

export function activeProducts(): CatalogProduct[] {
  return products;
}

export function findProduct(id: string): CatalogProduct | undefined {
  return products.find((product) => product.id === id);
}

export function activeExtras(): ExtraDefinition[] {
  return extras.filter((extra) => extra.active);
}
