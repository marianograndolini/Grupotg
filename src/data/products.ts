export type Currency = "USD" | "ARS";

export type PriceVariant = {
  id: string;
  label: string;
  costMarmoleria: number | null;
  costCmm: number | null;
  cmmCurrency: Currency;
  cmmEstimated: boolean;
  psp: number;
};

export type CatalogProduct = {
  id: string;
  name: string;
  family: string;
  group: string;
  material: string;
  finish: string;
  currency: Currency;
  slabTiers?: Partial<Record<"extra" | "estandar" | "comercial" | "oferta", number>>;
  variants: PriceVariant[];
};

/** Lista BCR octubre 2026. Precios netos por m², sin IVA. */
export const catalogProducts: CatalogProduct[] = [
  {
    "id": "superficies-sinterizadas-premium-grupo-0-absolute-black-m",
    "name": "Absolute Black M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-0-aurora-bm-m-p",
    "name": "Aurora BM M / P",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M / P",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-0-coralina-m",
    "name": "Coralina M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-0-gris-manhattan-m",
    "name": "Gris Manhattan M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-0-ivory-desert-m",
    "name": "Ivory Desert M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-0-metro-cream-1-m",
    "name": "Metro Cream (1) M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-0-metro-grey-1-m",
    "name": "Metro Grey (1) M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-0-toscana-vena-bm-m",
    "name": "Toscana Vena BM M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-0-tundra-dark-m",
    "name": "Tundra Dark M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 0",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140.0,
        "costCmm": 218.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 392.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-aria-25-bm-m-p",
    "name": "Aria 25 BM M / P",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M / P",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-bianco-lasa-bm-m",
    "name": "Bianco Lasa BM M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-blanco-zen-m-p",
    "name": "Blanco Zen M / P",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M / P",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-calacatta-antico-bm-m",
    "name": "Calacatta Antico BM M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-calacatta-borghini-bm-3d",
    "name": "Calacatta Borghini BM 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-ceppo-di-gre-bm-3d",
    "name": "Ceppo di Gre BM 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-dazzle-bm-m",
    "name": "Dazzle BM M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-desert-black-m",
    "name": "Desert Black M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-limestone-m",
    "name": "Limestone M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-summer-calm-m",
    "name": "Summer Calm M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-titanium-black-m",
    "name": "Titanium Black M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-travertino-navona-m",
    "name": "Travertino Navona M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-1-travertino-silver-3d",
    "name": "Travertino Silver 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 1",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 190.0,
        "costCmm": 278.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 475.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-blanco-jade-m",
    "name": "Blanco Jade M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-bronze-armani-m",
    "name": "Bronze Armani M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-ember-bm-3d",
    "name": "Ember BM 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-fior-di-bosco-bm-m",
    "name": "Fior Di Bosco BM M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-lava-black-3d",
    "name": "Lava Black 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-macchia-vecchia-bm-m-p",
    "name": "Macchia Vecchia BM M / P",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "M / P",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-marquina-bm-p",
    "name": "Marquina BM * P",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "P",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-onyx-black-bm-3d",
    "name": "Onyx Black BM 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-onyx-white-bm-3d",
    "name": "Onyx White BM 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-ora-gold-bm-m-p",
    "name": "Ora Gold BM M / P",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "M / P",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-patagonia-gold-bm-p-3d",
    "name": "Patagonia Gold BM P / 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "P / 3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-taj-mahal-3d",
    "name": "Taj Mahal 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-2-vena-oro-bm-m",
    "name": "Vena Oro BM M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 2",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-3-alpinus-white-bm-3d",
    "name": "Alpinus White BM 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 3",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 285.0,
        "costCmm": 392.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 713.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-3-brescia-imperiale-bm-m-3d",
    "name": "Brescia Imperiale BM M / 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 3",
    "material": "Sinterizado premium",
    "finish": "M / 3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 285.0,
        "costCmm": 392.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 713.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-3-calacatta-vagli-bm-p",
    "name": "Calacatta Vagli BM P",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 3",
    "material": "Sinterizado premium",
    "finish": "P",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 285.0,
        "costCmm": 392.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 713.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-3-verde-selva-m",
    "name": "Verde Selva M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 3",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 285.0,
        "costCmm": 392.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 713.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-arabescato-wow-m",
    "name": "Arabescato Wow M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-calacatta-viola-bm-m-3d",
    "name": "Calacatta Viola BM M / 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "M / 3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-camouflage-m",
    "name": "Camouflage M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-camouflage-light-bm-3d",
    "name": "Camouflage Light BM 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-ceppo-carabelas-bm-3d",
    "name": "Ceppo Carabelas BM 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-dalmata-bm-m",
    "name": "Dalmata BM M",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "M",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-lumiere-bm-m-3d",
    "name": "Lumiere BM M / 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "M / 3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-negresco-01-3d",
    "name": "Negresco 01 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "superficies-sinterizadas-premium-grupo-4-negresco-02-3d",
    "name": "Negresco 02 3D",
    "family": "Superficies sinterizadas premium",
    "group": "Grupo 4",
    "material": "Sinterizado premium",
    "finish": "3D",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 315.0,
        "costCmm": 428.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 788.0
      }
    ]
  },
  {
    "id": "mineral-12mm-blanco-cana-24",
    "name": "Blanco Cana 24",
    "family": "Superficies de minerales",
    "group": "12 mm",
    "material": "Mineral",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 115.0,
        "costCmm": 173.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 311.0
      }
    ]
  },
  {
    "id": "mineral-12mm-blanco-paloma",
    "name": "Blanco Paloma",
    "family": "Superficies de minerales",
    "group": "12 mm",
    "material": "Mineral",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 115.0,
        "costCmm": 173.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 311.0
      }
    ]
  },
  {
    "id": "mineral-12mm-blanco-nube",
    "name": "Blanco Nube",
    "family": "Superficies de minerales",
    "group": "12 mm",
    "material": "Mineral",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 130.0,
        "costCmm": 191.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 351.0
      }
    ]
  },
  {
    "id": "mineral-12mm-blanco-icon",
    "name": "Blanco Icon",
    "family": "Superficies de minerales",
    "group": "12 mm",
    "material": "Mineral",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 130.0,
        "costCmm": 191.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 351.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-0-20-mm-blanco-cana-24-n-j",
    "name": "Blanco Cana 24 N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 0 · 20 MM",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 130.0,
        "costCmm": 191.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 351.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-0-20-mm-blanco-paloma-n-j",
    "name": "Blanco Paloma N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 0 · 20 MM",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 130.0,
        "costCmm": 191.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 351.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-1-blanco-glitter-n",
    "name": "Blanco Glitter N",
    "family": "Superficies de minerales",
    "group": "Grupo 1",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 165.0,
        "costCmm": 233.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 363.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-1-blanco-nube-n-j",
    "name": "Blanco Nube N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 1",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 165.0,
        "costCmm": 233.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 363.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-1-crema-pisa-n",
    "name": "Crema Pisa * N",
    "family": "Superficies de minerales",
    "group": "Grupo 1",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 165.0,
        "costCmm": 233.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 363.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-1-gris-topo-n-j",
    "name": "Gris Topo * N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 1",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 165.0,
        "costCmm": 233.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 363.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-1-negro-glitter-n",
    "name": "Negro Glitter N",
    "family": "Superficies de minerales",
    "group": "Grupo 1",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 165.0,
        "costCmm": 233.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 363.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-1-terrazzo-white-n",
    "name": "Terrazzo White N",
    "family": "Superficies de minerales",
    "group": "Grupo 1",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 165.0,
        "costCmm": 233.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 363.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-basaltina-n-j",
    "name": "Basaltina N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-blanco-icon-n-j",
    "name": "Blanco Icon ◊ N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-cemento-n-j",
    "name": "Cemento * N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-greyge-n-j",
    "name": "Greyge * N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-gris-fosil-j",
    "name": "Gris Fosil ◊ * J",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-gris-zen-n",
    "name": "Gris Zen * N",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-gris-zero-n",
    "name": "Gris Zero * N",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-negro-betun-n",
    "name": "Negro Betun N",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-statuarietto-24-j",
    "name": "Statuarietto 24 J",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-statuario-j",
    "name": "Statuario J",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-2-venatino-n",
    "name": "Venatino ◊ N",
    "family": "Superficies de minerales",
    "group": "Grupo 2",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 185.0,
        "costCmm": 257.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 407.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-bianco-luxe-j",
    "name": "Bianco Luxe J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-bianco-silver-j",
    "name": "Bianco Silver * J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-calacatta-borghini-bm-j",
    "name": "Calacatta Borghini BM J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-calacatta-clasico-j",
    "name": "Calacatta Clasico J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-calacatta-clasico-r-j",
    "name": "Calacatta Clasico R J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "R / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-calacatta-d-or-j",
    "name": "Calacatta D'or J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-calacatta-gold-bm-j",
    "name": "Calacatta Gold BM * J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-calacatta-versalles-n",
    "name": "Calacatta Versalles N",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "N",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-concrete-n-j",
    "name": "Concrete ◊ N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-concrete-dark-n-j",
    "name": "Concrete Dark ◊ N / J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "N / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-concrete-sand-j",
    "name": "Concrete Sand ◊ J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-estatuario-venato-j",
    "name": "Estatuario Venato J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-estatuario-venato-r-j",
    "name": "Estatuario Venato R J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "R / J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-nero-marquina-j",
    "name": "Nero Marquina ◊ * J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "superficies-de-minerales-grupo-3-taj-j",
    "name": "Taj J",
    "family": "Superficies de minerales",
    "group": "Grupo 3",
    "material": "Mineral",
    "finish": "J",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 220.0,
        "costCmm": 299.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 521.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-calacatta-roma-bm-k",
    "name": "Calacatta Roma BM * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-cement-s",
    "name": "Cement * S",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "S",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-krater-rw",
    "name": "Krater * RW",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "RW",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-l-avenue-blanc-k",
    "name": "L'avenue Blanc K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-nero-marquina-k",
    "name": "Nero Marquina ◊ * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-perla-s",
    "name": "Perla * S",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "S",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-phedra-s",
    "name": "Phedra * S",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "S",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-pierre-bleue-k",
    "name": "Pierre Bleue * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-pietra-di-luna-1-k",
    "name": "Pietra Di Luna (1) K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-pietra-di-osso-k",
    "name": "Pietra Di Osso K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-0-pietra-di-piombo-k",
    "name": "Pietra Di Piombo K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 0",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 160.0,
        "costCmm": 242.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 400.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 550.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-artisan-k",
    "name": "Artisan * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-basalt-black-s",
    "name": "Basalt Black * S",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "S",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-beton-k",
    "name": "Beton K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-ceppo-di-gres-k",
    "name": "Ceppo Di Gres * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-ignea-rw",
    "name": "Ignea * RW",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "RW",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-iron-copper-s",
    "name": "Iron Copper * S",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "S",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-iron-corten-s",
    "name": "Iron Corten * S",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "S",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-iron-grey-s",
    "name": "Iron Grey * S",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "S",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-mamba-k",
    "name": "Mamba * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-nero-s",
    "name": "Nero S",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "S",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-1-zaha-stone-k",
    "name": "Zaha Stone * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 1",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 180.0,
        "costCmm": 266.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 260.0,
        "costCmm": 362.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 650.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-black-obsession-k",
    "name": "Black Obsession K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-calatorao-k",
    "name": "Calatorao K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-layla-sl",
    "name": "Layla * SL",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "SL",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-nero-zimbabwe-rw",
    "name": "Nero Zimbabwe RW",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "RW",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-nero-zimbabwe-2da-rw",
    "name": "Nero Zimbabwe 2DA RW",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "RW",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-new-york-new-york-k",
    "name": "New York - New York K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-rapolano",
    "name": "Rapolano *",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-retrostone-k",
    "name": "Retrostone * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-2-whitesands",
    "name": "Whitesands",
    "family": "Superficies sinterizadas",
    "group": "Grupo 2",
    "material": "Sinterizado",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-3-artic-white-k-n",
    "name": "Artic White K / N",
    "family": "Superficies sinterizadas",
    "group": "Grupo 3",
    "material": "Sinterizado",
    "finish": "K / N",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 550.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 320.0,
        "costCmm": 434.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 800.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-3-strata-argentum-riverwa-rw",
    "name": "Strata Argentum Riverwa RW",
    "family": "Superficies sinterizadas",
    "group": "Grupo 3",
    "material": "Sinterizado",
    "finish": "RW",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 220.0,
        "costCmm": 314.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 550.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 320.0,
        "costCmm": 434.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 800.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-4-abu-dhabi-k",
    "name": "Abu Dhabi * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 4",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 340.0,
        "costCmm": 458.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 850.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-4-abu-dhabi-white-k",
    "name": "Abu Dhabi White K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 4",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 340.0,
        "costCmm": 458.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 850.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-4-calacatta-bm-k",
    "name": "Calacatta BM * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 4",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 340.0,
        "costCmm": 458.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 850.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-4-calacatta-06-dp",
    "name": "Calacatta 06+ DP",
    "family": "Superficies sinterizadas",
    "group": "Grupo 4",
    "material": "Sinterizado",
    "finish": "DP",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 340.0,
        "costCmm": 458.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 850.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-4-mont-blanc-k",
    "name": "Mont Blanc * K",
    "family": "Superficies sinterizadas",
    "group": "Grupo 4",
    "material": "Sinterizado",
    "finish": "K",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 240.0,
        "costCmm": 338.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 340.0,
        "costCmm": 458.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 850.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-5-abu-dhabi-polished-dp",
    "name": "Abu Dhabi Polished DP",
    "family": "Superficies sinterizadas",
    "group": "Grupo 5",
    "material": "Sinterizado",
    "finish": "DP",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 280.0,
        "costCmm": 386.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 415.0,
        "costCmm": 548.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1038.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-5-abu-dhabi-white-dp",
    "name": "Abu Dhabi White DP",
    "family": "Superficies sinterizadas",
    "group": "Grupo 5",
    "material": "Sinterizado",
    "finish": "DP",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 280.0,
        "costCmm": 386.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 415.0,
        "costCmm": 548.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1038.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-5-alexandra-u",
    "name": "Alexandra * U",
    "family": "Superficies sinterizadas",
    "group": "Grupo 5",
    "material": "Sinterizado",
    "finish": "U",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 280.0,
        "costCmm": 386.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 415.0,
        "costCmm": 548.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1038.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-5-alexandra-r-u",
    "name": "Alexandra R U",
    "family": "Superficies sinterizadas",
    "group": "Grupo 5",
    "material": "Sinterizado",
    "finish": "R / U",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 280.0,
        "costCmm": 386.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 415.0,
        "costCmm": 548.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1038.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-5-calacatta-gold-bm-dp",
    "name": "Calacatta Gold BM * DP",
    "family": "Superficies sinterizadas",
    "group": "Grupo 5",
    "material": "Sinterizado",
    "finish": "DP",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 280.0,
        "costCmm": 386.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 415.0,
        "costCmm": 548.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1038.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-5-calacatta-luxe-bm-u",
    "name": "Calacatta Luxe BM * U",
    "family": "Superficies sinterizadas",
    "group": "Grupo 5",
    "material": "Sinterizado",
    "finish": "U",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 280.0,
        "costCmm": 386.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 415.0,
        "costCmm": 548.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1038.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-5-calacatta-luxe-2da-u",
    "name": "Calacatta Luxe 2DA U",
    "family": "Superficies sinterizadas",
    "group": "Grupo 5",
    "material": "Sinterizado",
    "finish": "U",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 280.0,
        "costCmm": 386.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 415.0,
        "costCmm": 548.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1038.0
      }
    ]
  },
  {
    "id": "sinterizada-grupo-5-himalaya-crystal-u",
    "name": "Himalaya Crystal * U",
    "family": "Superficies sinterizadas",
    "group": "Grupo 5",
    "material": "Sinterizado",
    "finish": "U",
    "currency": "USD",
    "variants": [
      {
        "id": "6mm",
        "label": "6 mm",
        "costMarmoleria": 280.0,
        "costCmm": 386.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      },
      {
        "id": "12mm",
        "label": "12 mm",
        "costMarmoleria": 415.0,
        "costCmm": 548.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1038.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-1-calacatta-monet",
    "name": "Calacatta Monet",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 1",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 400.0,
        "costCmm": 530.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 1000.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-1-travertino-navona-omg-veta-apom",
    "name": "Travertino Navona OMG Veta Apom",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 1",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 400.0,
        "costCmm": 530.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 1000.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-2-breccia-toscana",
    "name": "Breccia Toscana",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 2",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 715.0,
        "costCmm": 908.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1788.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-2-breccia-vaticano",
    "name": "Breccia Vaticano",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 2",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 715.0,
        "costCmm": 908.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1788.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-2-calacatta-arni",
    "name": "Calacatta Arni",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 2",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 715.0,
        "costCmm": 908.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1788.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-2-calacatta-verde",
    "name": "Calacatta Verde",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 2",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 715.0,
        "costCmm": 908.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1788.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-3-amazonite",
    "name": "Amazonite",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 3",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 800.0,
        "costCmm": 1010.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2000.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-3-calacatta-leonardo",
    "name": "Calacatta Leonardo",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 3",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 800.0,
        "costCmm": 1010.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2000.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-3-calacatta-oyster",
    "name": "Calacatta Oyster",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 3",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 800.0,
        "costCmm": 1010.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2000.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-3-onix-blanco-extra",
    "name": "Onix Blanco Extra",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 3",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 800.0,
        "costCmm": 1010.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2000.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-3-patagonia-wow",
    "name": "Patagonia WOW",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 3",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 800.0,
        "costCmm": 1010.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2000.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-4-calacatta-statuario-extra-ldo20",
    "name": "Calacatta Statuario Extra Ldo20",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 4",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 950.0,
        "costCmm": 1190.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2375.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-4-statuario-michelangelo-ldo20",
    "name": "Statuario Michelangelo Ldo20",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 4",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 950.0,
        "costCmm": 1190.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2375.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-5-amazonite-wow",
    "name": "Amazonite Wow",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 5",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1150.0,
        "costCmm": 1430.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2875.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-5-azul-bahia",
    "name": "Azul Bahia",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 5",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1150.0,
        "costCmm": 1430.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2875.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-5-calacatta-viola-bm",
    "name": "Calacatta Viola BM",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 5",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1150.0,
        "costCmm": 1430.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2875.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-5-calacatta-viola-antico",
    "name": "Calacatta Viola Antico",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 5",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1150.0,
        "costCmm": 1430.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2875.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-5-four-seasons",
    "name": "Four Seasons",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 5",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1150.0,
        "costCmm": 1430.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2875.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-5-les-quatre-saisons-apom",
    "name": "Les Quatre Saisons Apom",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 5",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1150.0,
        "costCmm": 1430.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2875.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-5-spectra-blue-labra-austral",
    "name": "Spectra Blue (Labra Austral)",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 5",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1150.0,
        "costCmm": 1430.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 2875.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-6-calacatta-plus",
    "name": "Calacatta Plus",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 6",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1800.0,
        "costCmm": 2210.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 4500.0
      }
    ]
  },
  {
    "id": "piedras-naturales-exclusivas-grupo-6-portoro-super",
    "name": "Portoro Super",
    "family": "Piedras naturales exclusivas",
    "group": "Grupo 6",
    "material": "Piedra natural",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 1800.0,
        "costCmm": 2210.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 4500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-black-salinas",
    "name": "Black Salinas",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-brown-antique",
    "name": "Brown Antique",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-cygnus",
    "name": "Cygnus",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-kilimanjaro",
    "name": "Kilimanjaro",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-maori",
    "name": "Maori",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-nacar-white",
    "name": "Nacar White ʬʬ",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-new-calacatta",
    "name": "New Calacatta ʬʬ",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-spring-falls",
    "name": "Spring Falls ʬʬ",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-terracota-leather",
    "name": "Terracota Leather",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-titanium",
    "name": "Titanium",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-0-volga-blue",
    "name": "Volga Blue",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 0",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 325.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-alpinus",
    "name": "Alpinus",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-black-phantus-leather",
    "name": "Black Phantus Leather",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-matrix",
    "name": "Matrix",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-mont-blanc",
    "name": "Mont Blanc *",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-moulin-rouge",
    "name": "Moulin Rouge",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-negresco-antic",
    "name": "Negresco Antic",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-ocean-blue",
    "name": "Ocean Blue ʬʬ",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-piedra-ceppo-toscano",
    "name": "Piedra Ceppo Toscano",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-tan-taj",
    "name": "Tan Taj",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-1-verde-mist-leather",
    "name": "Verde Mist Leather",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 1",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 280.0,
        "costCmm": 421.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 700.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-adamantium",
    "name": "Adamantium",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-allure",
    "name": "Allure ʬʬ",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-aurora-borealis",
    "name": "Aurora Borealis",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-black-taurus-lod",
    "name": "Black Taurus Lod",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-breccia-imperiale-leather",
    "name": "Breccia Imperiale Leather",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-bronzite-leather",
    "name": "Bronzite Leather",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-donatello",
    "name": "Donatello",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-silver-white",
    "name": "Silver White",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-taj-mahal",
    "name": "Taj Mahal",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-2-verde-gaya",
    "name": "Verde Gaya",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 2",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 360.0,
        "costCmm": 517.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 900.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-3-avalon",
    "name": "Avalon",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 3",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 425.0,
        "costCmm": 595.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1063.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-3-emerald-green-1ra",
    "name": "Emerald Green 1ra",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 3",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 425.0,
        "costCmm": 595.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1063.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-3-patagonia-golden",
    "name": "Patagonia Golden",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 3",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 425.0,
        "costCmm": 595.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1063.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-4-blue-roma-light",
    "name": "Blue Roma Light",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 4",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 475.0,
        "costCmm": 655.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1188.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-4-ijen-blue",
    "name": "Ijen Blue",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 4",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 475.0,
        "costCmm": 655.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1188.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-4-matarazzo",
    "name": "Matarazzo",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 4",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 475.0,
        "costCmm": 655.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1188.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-4-patagonia-deep",
    "name": "Patagonia Deep",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 4",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 475.0,
        "costCmm": 655.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1188.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-4-patagonia-pink",
    "name": "Patagonia Pink",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 4",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 475.0,
        "costCmm": 655.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1188.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-4-verde-xingu",
    "name": "Verde Xingu",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 4",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 475.0,
        "costCmm": 655.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1188.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-5-avocatus",
    "name": "Avocatus",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 5",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 525.0,
        "costCmm": 715.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1313.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-5-calacatta-vaticano",
    "name": "Calacatta Vaticano",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 5",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 525.0,
        "costCmm": 715.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1313.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-5-cuarzo-lucent",
    "name": "Cuarzo Lucent",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 5",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 525.0,
        "costCmm": 715.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1313.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-5-da-vinci",
    "name": "Da Vinci",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 5",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 525.0,
        "costCmm": 715.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1313.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-5-fusion",
    "name": "Fusión",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 5",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 525.0,
        "costCmm": 715.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1313.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-5-iceland",
    "name": "Iceland",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 5",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 525.0,
        "costCmm": 715.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1313.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-5-marina-green",
    "name": "Marina Green",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 5",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 525.0,
        "costCmm": 715.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1313.0
      }
    ]
  },
  {
    "id": "cuarcitas-y-granitos-exoticos-grupo-5-yellow-bamboo",
    "name": "Yellow Bamboo",
    "family": "Cuarcitas y granitos exóticos",
    "group": "Grupo 5",
    "material": "Cuarcita o granito",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 525.0,
        "costCmm": 715.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1313.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-basalto-italiano",
    "name": "Basalto Italiano",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-beige-nilo",
    "name": "Beige Nilo",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-beige-sahara",
    "name": "Beige Sahara",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-blanco-carrara-d",
    "name": "Blanco Carrara \"D\"",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-blanco-cristal",
    "name": "Blanco Cristal",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-caliza-chablis-toscana",
    "name": "Caliza Chablis Toscana",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-crema-marfil-comerc",
    "name": "Crema Marfil Comerc",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-desert-linen-apom",
    "name": "Desert Linen Apom",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-desert-linen-toscana",
    "name": "Desert Linen Toscana",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-piedra-niwala-yellow-rco",
    "name": "Piedra Niwala Yellow Rco",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-piedra-niwala-yellow-resinado",
    "name": "Piedra Niwala Yellow Resinado",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-0-white-michelangelo",
    "name": "White Michelangelo",
    "family": "Mármoles y calizas",
    "group": "Grupo 0",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 170.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-beige-sahara-extra",
    "name": "Beige Sahara Extra",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-blanco-carrara-cd",
    "name": "Blanco Carrara \"CD\"",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-blanco-royal",
    "name": "Blanco Royal",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-botticino-clasico-super",
    "name": "Botticino Clasico Super",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-cordoba",
    "name": "Cordoba",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-desert-cream",
    "name": "Desert Cream",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-piedra-ceppo-light",
    "name": "Piedra Ceppo Light",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-piedra-saint-remy-clair",
    "name": "Piedra Saint-Remy Clair",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-pietra-d-avola",
    "name": "Pietra d'Avola",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-1-verde-oriental",
    "name": "Verde Oriental",
    "family": "Mármoles y calizas",
    "group": "Grupo 1",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 135.0,
        "costCmm": 212.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 338.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-bianco-perlino",
    "name": "Bianco Perlino",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-blanco-carrara-c",
    "name": "Blanco Carrara \"C\"",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-blanco-nieve",
    "name": "Blanco Nieve",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-crema-marfil-extra",
    "name": "Crema Marfil Extra",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-desert-brown",
    "name": "Desert Brown",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-emperador-oscuro",
    "name": "Emperador Oscuro",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-jura-beige",
    "name": "Jura Beige",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-marron-imperial",
    "name": "Marron Imperial",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-moonbeige",
    "name": "Moonbeige",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-mosa-white",
    "name": "Mosa White",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-perlado",
    "name": "Perlado",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-rojo-alicante",
    "name": "Rojo Alicante",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-rosalia",
    "name": "Rosalia",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-savana-grey",
    "name": "Savana Grey",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-silk-georgette",
    "name": "Silk Georgette",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-silver-galaxy",
    "name": "Silver Galaxy",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-silver-galaxy-apom",
    "name": "Silver Galaxy Apom",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-tundra-grey",
    "name": "Tundra Grey",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-2-veria-green",
    "name": "Veria Green",
    "family": "Mármoles y calizas",
    "group": "Grupo 2",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 254.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 425.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-arabescato-cotton-comercial",
    "name": "Arabescato cotton comercial",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-blanco-carrara-c-select",
    "name": "Blanco Carrara \"C\" Select",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-fantastic-grey",
    "name": "Fantastic Grey",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-fantasy-white",
    "name": "Fantasy White",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-fendi-green",
    "name": "Fendi Green",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-fleur-de-la-passion",
    "name": "Fleur De La Passion",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-goflan-silver",
    "name": "Goflan Silver",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-luxury-white",
    "name": "Luxury White",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-marron-bosque",
    "name": "Marron Bosque",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-perlino-rosato",
    "name": "Perlino Rosato",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-tundra-dark",
    "name": "Tundra Dark",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-3-verde-bosque",
    "name": "Verde Bosque",
    "family": "Mármoles y calizas",
    "group": "Grupo 3",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200.0,
        "costCmm": 290.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 500.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-antracite-dark",
    "name": "Antracite Dark",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-arabescato-orobico",
    "name": "Arabescato Orobico",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-basaltina-leather",
    "name": "Basaltina Leather",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-bianco-venatino",
    "name": "Bianco Venatino",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-blanco-carrara-gioia",
    "name": "Blanco Carrara Gioia",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-blanco-griego",
    "name": "Blanco Griego",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-blanco-thassos",
    "name": "Blanco Thassos",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-estatuarieto",
    "name": "Estatuarieto",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-flor-di-pesco-carnico",
    "name": "Flor Di Pesco Carnico",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-grigio-carnico",
    "name": "Grigio Carnico *",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-negro-marquina-bm",
    "name": "Negro Marquina BM",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-new-port-laurent",
    "name": "New Port Laurent",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-rosso-orobico",
    "name": "Rosso Orobico",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-verde-alpe",
    "name": "Verde Alpe",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-4-vittoria-apom",
    "name": "Vittoria Apom",
    "family": "Mármoles y calizas",
    "group": "Grupo 4",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 300.0,
        "costCmm": 410.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 750.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-arabescato-extra-vagli",
    "name": "Arabescato Extra (Vagli)",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-azul-cielo",
    "name": "Azul Cielo",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-bianco-covelano-macchia-vecchia",
    "name": "Bianco Covelano Macchia Vecchia",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-bianco-lasa-bm",
    "name": "Bianco Lasa BM",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-camouflage",
    "name": "Camouflage",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-cipollino-apom",
    "name": "Cipollino Apom",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-cote-d-azur",
    "name": "Cote D'azur",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-dalmata-bm",
    "name": "Dalmata BM",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-deep-river",
    "name": "Deep River",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-dolomita-sunset",
    "name": "Dolomita Sunset",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-giallo-di-siena",
    "name": "Giallo Di Siena",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-invisible-greygold",
    "name": "Invisible Greygold",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-lilac",
    "name": "Lilac",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-new-st-laurent",
    "name": "New St Laurent",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-paonazzo",
    "name": "Paonazzo",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-rosa-norvegia",
    "name": "Rosa Norvegia",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-rosso-anatolia",
    "name": "Rosso Anatolia",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-rosso-levanto-turco",
    "name": "Rosso Levanto Turco",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-rosso-venato",
    "name": "Rosso Venato",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-sahara-noir",
    "name": "Sahara Noir",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-silver-wave",
    "name": "Silver Wave",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-vanilla-ice",
    "name": "Vanilla Ice",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "marmoles-y-calizas-grupo-5-verde-arcadia",
    "name": "Verde Arcadia",
    "family": "Mármoles y calizas",
    "group": "Grupo 5",
    "material": "Mármol o caliza",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 450.0,
        "costCmm": 590.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 1125.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-0-trav-turco-agua-extra-tap-apom",
    "name": "Trav Turco Agua Extra Tap Apom",
    "family": "Travertinos",
    "group": "Travertinos 0",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 155.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-0-trav-turco-clasico-agua-s-tap",
    "name": "Trav Turco Clasico Agua S Tap",
    "family": "Travertinos",
    "group": "Travertinos 0",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100.0,
        "costCmm": 155.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-1-trav-turco-agua-s-tap-aren-30",
    "name": "Trav Turco Agua S Tap Aren 30",
    "family": "Travertinos",
    "group": "Travertinos 1",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 180.0,
        "costCmm": 251.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-1-trav-ivory-agua",
    "name": "Trav. Ivory Agua",
    "family": "Travertinos",
    "group": "Travertinos 1",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 180.0,
        "costCmm": 251.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-1-travertino-rojo",
    "name": "Travertino Rojo",
    "family": "Travertinos",
    "group": "Travertinos 1",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 180.0,
        "costCmm": 251.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-1-travertino-romano-striatto-rco",
    "name": "Travertino Romano Striatto Rco",
    "family": "Travertinos",
    "group": "Travertinos 1",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 180.0,
        "costCmm": 251.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-1-travertino-turco-veta",
    "name": "Travertino Turco Veta",
    "family": "Travertinos",
    "group": "Travertinos 1",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 180.0,
        "costCmm": 251.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 450.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-trav-ivory-la-veta-rco",
    "name": "Trav Ivory La Veta Rco",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-trav-ivory-veta",
    "name": "Trav Ivory Veta",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-trav-lawrence-veta-apom-taponado",
    "name": "Trav Lawrence Veta Apom Taponado",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-trav-romano-light-veta-rco",
    "name": "Trav Romano Light Veta Rco",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-trav-rom-silver-striatto-extra",
    "name": "Trav. Rom. Silver Striatto Extra",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-trav-romano-striatto-s-tap",
    "name": "Trav. Romano Striatto S Tap",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-travertino-lawrence-veta-apom-sin-tap",
    "name": "Travertino Lawrence Veta Apom Sin Tap",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-travertino-lawrence-veta-rco",
    "name": "Travertino Lawrence Veta Rco",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-travertino-silver-veta-s-tap",
    "name": "Travertino Silver Veta S Tap",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-travertino-titanium-tap",
    "name": "Travertino Titanium Tap",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "travertinos-travertinos-2-travertino-veta-ivory-resinado",
    "name": "Travertino Veta Ivory Resinado",
    "family": "Travertinos",
    "group": "Travertinos 2",
    "material": "Travertino",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 600.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-1-grigio-carnico",
    "name": "Grigio Carnico *",
    "family": "Terrazzo",
    "group": "Grupo 1",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 125.0,
        "costCmm": 185.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 275.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-1-lotus",
    "name": "Lotus *",
    "family": "Terrazzo",
    "group": "Grupo 1",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 125.0,
        "costCmm": 185.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 275.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-1-maremma",
    "name": "Maremma *",
    "family": "Terrazzo",
    "group": "Grupo 1",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 125.0,
        "costCmm": 185.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 275.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-1-verde-alpi",
    "name": "Verde Alpi *",
    "family": "Terrazzo",
    "group": "Grupo 1",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 125.0,
        "costCmm": 185.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 275.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-2-arabescato-bianco",
    "name": "Arabescato Bianco *",
    "family": "Terrazzo",
    "group": "Grupo 2",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 239.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 374.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-2-berlin",
    "name": "Berlin *",
    "family": "Terrazzo",
    "group": "Grupo 2",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 239.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 374.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-2-brera",
    "name": "Brera *",
    "family": "Terrazzo",
    "group": "Grupo 2",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 239.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 374.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-2-grigio-perla",
    "name": "Grigio Perla *",
    "family": "Terrazzo",
    "group": "Grupo 2",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 239.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 374.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-2-new-york",
    "name": "New York *",
    "family": "Terrazzo",
    "group": "Grupo 2",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 170.0,
        "costCmm": 239.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 374.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-3-magnolia",
    "name": "Magnolia *",
    "family": "Terrazzo",
    "group": "Grupo 3",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 528.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-3-palladio-doge",
    "name": "Palladio Doge *",
    "family": "Terrazzo",
    "group": "Grupo 3",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 528.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-3-palladio-fenice",
    "name": "Palladio Fenice *",
    "family": "Terrazzo",
    "group": "Grupo 3",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 528.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-3-palladio-griso",
    "name": "Palladio Griso *",
    "family": "Terrazzo",
    "group": "Grupo 3",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 528.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-3-palladio-moro",
    "name": "Palladio Moro *",
    "family": "Terrazzo",
    "group": "Grupo 3",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 528.0
      }
    ]
  },
  {
    "id": "terrazzo-grupo-3-vendome",
    "name": "Vendome *",
    "family": "Terrazzo",
    "group": "Grupo 3",
    "material": "Terrazzo",
    "finish": "",
    "currency": "USD",
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 240.0,
        "costCmm": 323.0,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 528.0
      }
    ]
  },
  {
    "id": "cuarzos-suggar-white",
    "name": "Suggar White",
    "family": "Cuarzos",
    "group": "Cuarzos",
    "material": "Cuarzo",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 130
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 130,
        "costCmm": 206,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 286
      }
    ]
  },
  {
    "id": "cuarzos-absolute-white",
    "name": "Absolute White",
    "family": "Cuarzos",
    "group": "Cuarzos",
    "material": "Cuarzo",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 180
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 180,
        "costCmm": 266,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 396
      }
    ]
  },
  {
    "id": "granitos-nacionales-amadeus",
    "name": "Amadeus",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 108000
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 108000,
        "costCmm": 134,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 270000
      }
    ]
  },
  {
    "id": "granitos-nacionales-amadeus-leather",
    "name": "Amadeus Leather",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 111000
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 111000,
        "costCmm": 136,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 277500
      }
    ]
  },
  {
    "id": "granitos-nacionales-amadeus-vena-fina",
    "name": "Amadeus Vena Fina",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 127500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 127500,
        "costCmm": null,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 318750
      }
    ]
  },
  {
    "id": "granitos-nacionales-amadeus-vena-fina-leather",
    "name": "Amadeus Vena Fina Leather",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 140000
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140000,
        "costCmm": null,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 350000
      }
    ]
  },
  {
    "id": "granitos-nacionales-gris-mara",
    "name": "Gris Mara",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 89500,
      "estandar": 81000,
      "comercial": 68500,
      "oferta": 61500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 89500,
        "costCmm": 120,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 223750
      }
    ]
  },
  {
    "id": "granitos-nacionales-gris-mara-leather",
    "name": "Gris Mara Leather",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 98500,
      "estandar": 89500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 98500,
        "costCmm": 120,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 246250
      }
    ]
  },
  {
    "id": "granitos-nacionales-gris-perla",
    "name": "Gris Perla",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 84500,
      "estandar": 68500,
      "comercial": 62000,
      "oferta": 55500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 84500,
        "costCmm": 116,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 211250
      }
    ]
  },
  {
    "id": "granitos-nacionales-gris-veteado",
    "name": "Gris Veteado",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "estandar": 74500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 74500,
        "costCmm": null,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 186250
      }
    ]
  },
  {
    "id": "granitos-nacionales-rumi-black",
    "name": "Rumi Black",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "estandar": 74500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 74500,
        "costCmm": null,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 186250
      }
    ]
  },
  {
    "id": "granitos-nacionales-marron-coco",
    "name": "Marrón Coco",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 71000,
      "estandar": 62500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 71000,
        "costCmm": 85.25,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 177500
      }
    ]
  },
  {
    "id": "granitos-nacionales-rosa-antico",
    "name": "Rosa Antico",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 71000,
      "estandar": 62500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 71000,
        "costCmm": 85.25,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 177500
      }
    ]
  },
  {
    "id": "granitos-nacionales-negro-boreal",
    "name": "Negro Boreal",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 97500,
      "estandar": 86500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 97500,
        "costCmm": 126,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 243750
      }
    ]
  },
  {
    "id": "granitos-nacionales-black-cosmic",
    "name": "Black Cosmic",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 97500,
      "estandar": 86500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 97500,
        "costCmm": 126,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 243750
      }
    ]
  },
  {
    "id": "granitos-nacionales-negro-boreal-triple-o-doble-mesada",
    "name": "Negro Boreal Triple o Doble Mesada",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 102500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 102500,
        "costCmm": null,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 256250
      }
    ]
  },
  {
    "id": "granitos-nacionales-negro-boreal-leather",
    "name": "Negro Boreal Leather",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 107000
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 107000,
        "costCmm": 133,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 267500
      }
    ]
  },
  {
    "id": "granitos-nacionales-rosa-del-salto",
    "name": "Rosa del Salto",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 71000,
      "estandar": 64500,
      "comercial": 59500,
      "oferta": 52000
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 71000,
        "costCmm": 105,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 177500
      }
    ]
  },
  {
    "id": "granitos-nacionales-san-felipe",
    "name": "San Felipe",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 71000,
      "estandar": 64500,
      "comercial": 59500,
      "oferta": 52000
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 71000,
        "costCmm": 105,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 177500
      }
    ]
  },
  {
    "id": "granitos-nacionales-rojo-principe",
    "name": "Rojo Príncipe",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 71000,
      "estandar": 64500,
      "comercial": 59500,
      "oferta": 52000
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 71000,
        "costCmm": 105,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 177500
      }
    ]
  },
  {
    "id": "granitos-nacionales-sierra-chica",
    "name": "Sierra Chica",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 80000,
      "estandar": 71000,
      "comercial": 66000,
      "oferta": 54500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 80000,
        "costCmm": 112,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 200000
      }
    ]
  },
  {
    "id": "granitos-nacionales-marron-sierra-chica",
    "name": "Marrón Sierra Chica",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "extra": 80000,
      "estandar": 71000,
      "comercial": 66000,
      "oferta": 54500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 80000,
        "costCmm": 112,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 200000
      }
    ]
  },
  {
    "id": "granitos-nacionales-ofertas-a-barrer",
    "name": "Ofertas a barrer",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "estandar": 39500,
      "comercial": 32000,
      "oferta": 25000
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 39500,
        "costCmm": 47.45,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 98750
      }
    ]
  },
  {
    "id": "granitos-nacionales-otros-granitos-nacionales",
    "name": "Otros granitos nacionales",
    "family": "Granitos nacionales",
    "group": "Granitos nacionales",
    "material": "Granito",
    "finish": "",
    "currency": "ARS",
    "slabTiers": {
      "estandar": 71500
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 71500,
        "costCmm": null,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 178750
      }
    ]
  },
  {
    "id": "granitos-importados-amarillos-varios",
    "name": "Amarillos varios",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 85
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 85,
        "costCmm": 152,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 213
      }
    ]
  },
  {
    "id": "granitos-importados-be-black",
    "name": "Be Black",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 110,
      "estandar": 100,
      "comercial": 90
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 110,
        "costCmm": 182,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 285
      }
    ]
  },
  {
    "id": "granitos-importados-be-black-leather",
    "name": "Be Black Leather",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 110
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 110,
        "costCmm": 182,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 285
      }
    ]
  },
  {
    "id": "granitos-importados-blanco-ceara",
    "name": "Blanco Ceará",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 100
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100,
        "costCmm": 170,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 250
      }
    ]
  },
  {
    "id": "granitos-importados-blanco-dallas",
    "name": "Blanco Dallas",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 80,
      "estandar": 70,
      "comercial": 55
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 80,
        "costCmm": 146,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 200
      }
    ]
  },
  {
    "id": "granitos-importados-blanco-di-capri",
    "name": "Blanco di Capri",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 125
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 125,
        "costCmm": 200,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 313
      }
    ]
  },
  {
    "id": "granitos-importados-coffee-brown",
    "name": "Coffee Brown",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 125
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 125,
        "costCmm": 200,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 313
      }
    ]
  },
  {
    "id": "granitos-importados-ebony-crystal",
    "name": "Ebony Crystal",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 110
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 110,
        "costCmm": 182,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 275
      }
    ]
  },
  {
    "id": "granitos-importados-giallo-antico",
    "name": "Giallo Antico",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 72
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 72,
        "costCmm": 136,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 180
      }
    ]
  },
  {
    "id": "granitos-importados-blanco-fortaleza",
    "name": "Blanco Fortaleza",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 72
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 72,
        "costCmm": 136,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 180
      }
    ]
  },
  {
    "id": "granitos-importados-kashmire-white",
    "name": "Kashmire White",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 120
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 120,
        "costCmm": 194,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 300
      }
    ]
  },
  {
    "id": "granitos-importados-bianco-antico",
    "name": "Bianco Antico",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 120
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 120,
        "costCmm": 194,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 300
      }
    ]
  },
  {
    "id": "granitos-importados-lundhs-blue",
    "name": "Lundhs Blue",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 285
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 285,
        "costCmm": 392,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 713
      }
    ]
  },
  {
    "id": "granitos-importados-lundhs-emerald",
    "name": "Lundhs Emerald",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 285
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 285,
        "costCmm": 392,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 713
      }
    ]
  },
  {
    "id": "granitos-importados-lundhs-antique",
    "name": "Lundhs Antique",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 285
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 285,
        "costCmm": 392,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 713
      }
    ]
  },
  {
    "id": "granitos-importados-negro-absoluto",
    "name": "Negro Absoluto",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 200,
      "estandar": 175
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 200,
        "costCmm": 290,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 500
      }
    ]
  },
  {
    "id": "granitos-importados-negro-brasil",
    "name": "Negro Brasil",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 90,
      "estandar": 80,
      "comercial": 70
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 90,
        "costCmm": 158,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 250
      }
    ]
  },
  {
    "id": "granitos-importados-negro-brasil-flameado",
    "name": "Negro Brasil Flameado",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 80
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 80,
        "costCmm": 146,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 275
      }
    ]
  },
  {
    "id": "granitos-importados-negro-brasil-leather",
    "name": "Negro Brasil Leather",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 100
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100,
        "costCmm": 170,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 275
      }
    ]
  },
  {
    "id": "granitos-importados-negro-semi-absoluto",
    "name": "Negro Semi Absoluto",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 140
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 140,
        "costCmm": 218,
        "cmmCurrency": "USD",
        "cmmEstimated": false,
        "psp": 356
      }
    ]
  },
  {
    "id": "granitos-importados-silver-grey",
    "name": "Silver Grey",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 100
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100,
        "costCmm": 170,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 249
      }
    ]
  },
  {
    "id": "granitos-importados-vincent-black",
    "name": "Vincent Black",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "estandar": 100
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 100,
        "costCmm": 170,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 249
      }
    ]
  },
  {
    "id": "granitos-importados-verde-ubatuba",
    "name": "Verde Ubatuba",
    "family": "Granitos importados",
    "group": "Granitos importados",
    "material": "Granito",
    "finish": "",
    "currency": "USD",
    "slabTiers": {
      "extra": 75
    },
    "variants": [
      {
        "id": "unico",
        "label": "Lista",
        "costMarmoleria": 75,
        "costCmm": 140,
        "cmmCurrency": "USD",
        "cmmEstimated": true,
        "psp": 188
      }
    ]
  }
];
