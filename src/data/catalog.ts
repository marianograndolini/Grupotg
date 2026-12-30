/**
 * Catálogo y datos de empresa de Grupo TG.
 *
 * Puntos de extensión:
 * - Logo: copiar el archivo a `public/logo-grupo-tg.svg` (o .png) y completar `company.logoSrc`.
 *   Mientras `logoSrc` sea null, la interfaz y el presupuesto reservan el lugar del logo.
 * - Productos: agregar filas en `products` con nombre, material, precio por m² y los campos opcionales.
 *   El arreglo empieza vacío a propósito: el listado real se carga después.
 * - Extras: agregar filas en `extras`. Envío, ingletado y traforo ya están definidos.
 *   Si `unitPrice` es null, quien cotiza carga el precio en el presupuesto.
 */

export type ExtraUnit = "m2" | "ml" | "unidad" | "viaje" | "fijo";

export type MarbleProduct = {
  id: string;
  /** Nombre comercial, por ejemplo "Carrara". */
  name: string;
  /** Familia o tipo: mármol, granito, cuarzo, sinterizado, etc. */
  material: string;
  /** Precio de venta por metro cuadrado, en pesos. null = todavía sin precio. */
  pricePerM2: number | null;
  thicknessMm?: number;
  finish?: string;
  notes?: string;
  active: boolean;
};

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
  tagline: "Mármoles y piedras",
  /**
   * Ruta pública del logo, por ejemplo "/logo-grupo-tg.svg".
   * Dejar en null hasta recibir el archivo. No inventar un logo.
   */
  logoSrc: null as string | null,
  logoAlt: "Logo de Grupo TG",
  currency: "ARS",
  locale: "es-AR",
  /** Alícuota de IVA. null = el presupuesto no calcula impuesto. */
  taxRate: null as number | null,
  taxLabel: "IVA",
  quoteValidityDays: 15,
};

/**
 * Listado oficial de productos. Vacío hasta que se pase el catálogo.
 * Ejemplo de fila, no cargar datos reales acá hasta tenerlos:
 * {
 *   id: "carrara",
 *   name: "Carrara",
 *   material: "Mármol",
 *   pricePerM2: 0,
 *   thicknessMm: 20,
 *   finish: "Pulido",
 *   active: true,
 * }
 */
export const products: MarbleProduct[] = [];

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

export function activeProducts(): MarbleProduct[] {
  return products.filter((product) => product.active);
}

export function activeExtras(): ExtraDefinition[] {
  return extras.filter((extra) => extra.active);
}
