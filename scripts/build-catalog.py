#!/usr/bin/env python3
"""Build src/data/products.ts from the October 2026 price-list text."""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

TEXT = Path("/tmp/lista-precios-clean.txt").read_text()

FINISH_TOKENS = {
    "M",
    "P",
    "3D",
    "R",
    "N",
    "J",
    "K",
    "S",
    "RW",
    "SL",
    "U",
    "DP",
}


def slug(value: str) -> str:
    normalized = unicodedata.normalize("NFKD", value)
    ascii_text = "".join(ch for ch in normalized if not unicodedata.combining(ch))
    ascii_text = ascii_text.lower()
    ascii_text = re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-")
    return ascii_text or "item"


def parse_amount(raw: str) -> float | None:
    token = raw.strip().replace("USD", "").replace("$", "").replace("≈", "").replace("\xa0", "").strip()
    if token in {"", "—", "-", "–"}:
        return None
    token = token.replace(" ", "")
    if re.fullmatch(r"\d{1,3}(\.\d{3})+", token):
        return float(token.replace(".", ""))
    if re.fullmatch(r"\d+,\d+", token):
        return float(token.replace(",", "."))
    if re.fullmatch(r"\d+\.\d+", token):
        # 85.250 in a USD CMM is a decimal, not thousands: 85.25
        whole, frac = token.split(".")
        if len(frac) == 3 and int(whole) < 1000 and token.count(".") == 1 and not token.endswith("000"):
            return float(f"{whole}.{frac}")
        return float(token)
    if re.fullmatch(r"\d+", token):
        return float(token)
    raise ValueError(f"No pude leer el importe: {raw!r}")


def split_name_and_finish(line: str) -> tuple[str, str]:
    # Keep the list name intact. Codes like "R" distinguish products
    # (Calacatta Clasico vs Calacatta Clasico R) and must not be stripped.
    name = " ".join(line.split()).strip(" -")
    parts = name.split()
    finish: list[str] = []
    while parts and (parts[-1] in FINISH_TOKENS or parts[-1] == "/"):
        token = parts.pop()
        if token != "/":
            finish.append(token)
    finish.reverse()
    return name, " / ".join(finish)


products: list[dict] = []
seen: set[str] = set()


def add_product(product: dict) -> None:
    base = product["id"]
    candidate = base
    n = 2
    while candidate in seen:
        candidate = f"{base}-{n}"
        n += 1
    product["id"] = candidate
    seen.add(candidate)
    products.append(product)


def section_between(start: str, end: str | None) -> str:
    i = TEXT.find(start)
    if i < 0:
        raise SystemExit(f"No encontré la sección {start}")
    j = TEXT.find(end, i + len(start)) if end else len(TEXT)
    if end and j < 0:
        j = len(TEXT)
    return TEXT[i:j]


def grouped_products(block: str, family: str, material: str, currency: str = "USD") -> None:
    lines = [line.strip() for line in block.splitlines() if line.strip()]
    group = ""
    pending: list[tuple[str, str]] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("GRUPO ") or line.startswith("TRAVERTINOS ") or line.startswith("GRUPO 0 ·"):
            group = line.replace("GRUPO 0 · 20 MM", "Grupo 0 · 20 mm")
            if line.startswith("GRUPO "):
                group = "Grupo " + line.split(" ", 1)[1]
            elif line.startswith("TRAVERTINOS "):
                group = "Travertinos " + line.split(" ", 1)[1]
            pending = []
            i += 1
            continue
        if line.startswith("MARMOLERÍA"):
            marm = parse_amount(line.split(" ", 1)[1])
            cmm_line = lines[i + 1]
            psp_line = lines[i + 2]
            cmm_estimated = "≈" in cmm_line
            cmm = parse_amount(cmm_line.split(" ", 1)[1])
            psp = parse_amount(psp_line.split(" ", 1)[1])
            for name, finish in pending:
                add_product(
                    {
                        "id": slug(f"{family}-{group}-{name}"),
                        "name": name,
                        "family": family,
                        "group": group,
                        "material": material,
                        "finish": finish,
                        "currency": currency,
                        "variants": [
                            {
                                "id": "unico",
                                "label": "Lista",
                                "costMarmoleria": marm,
                                "costCmm": cmm,
                                "cmmCurrency": currency,
                                "cmmEstimated": cmm_estimated,
                                "psp": psp,
                            }
                        ],
                    }
                )
            pending = []
            i += 3
            continue
        if (
            line.startswith("IMPORTANTE")
            or line.startswith("❖")
            or line.startswith("CMM")
            or line.startswith("≈")
            or line.startswith("N normal")
            or line.startswith("S Satin")
            or line.startswith("M Mate")
            or line.startswith("Neto ")
            or line.startswith("Superficie ")
            or line.startswith("Doble ")
            or line.startswith("Piedras ")
            or line.startswith("Cuarcitas ")
            or line.startswith("Formato ")
            or line.startswith("2,5 ")
            or line.startswith("concrete")
            or "bookmatch" in line
        ):
            i += 1
            continue
        if group:
            # Join a name broken across lines, e.g. "Travertino Lawrence Veta Apom Sin" / "Tap"
            name_line = line
            if i + 1 < len(lines) and lines[i + 1] in {"Tap"}:
                name_line = f"{line} {lines[i + 1]}"
                i += 1
            name, finish = split_name_and_finish(name_line)
            if name:
                pending.append((name, finish))
        i += 1


def dual_thickness(block: str) -> None:
    lines = [line.strip() for line in block.splitlines() if line.strip()]
    group = ""
    pending: list[tuple[str, str]] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("GRUPO "):
            group = "Grupo " + line.split(" ", 1)[1]
            pending = []
            i += 1
            continue
        if line == "6 MM 12 MM":
            marm = lines[i + 1].split()
            cmm = lines[i + 2].split()
            psp = lines[i + 3].split()
            # MARMOLERÍA 160 220 / CMM ≈ 314 434 / PSP 700 1.038
            marm_vals = [parse_amount(tok) for tok in marm[1:]]
            cmm_estimated = "≈" in lines[i + 2]
            cmm_vals = [parse_amount(tok) for tok in cmm[1:] if tok != "≈"]
            psp_vals = [parse_amount(tok) for tok in psp[1:]]
            for name, finish in pending:
                add_product(
                    {
                        "id": slug(f"sinterizada-{group}-{name}"),
                        "name": name,
                        "family": "Superficies sinterizadas",
                        "group": group,
                        "material": "Sinterizado",
                        "finish": finish,
                        "currency": "USD",
                        "variants": [
                            {
                                "id": "6mm",
                                "label": "6 mm",
                                "costMarmoleria": marm_vals[0],
                                "costCmm": cmm_vals[0],
                                "cmmCurrency": "USD",
                                "cmmEstimated": cmm_estimated,
                                "psp": psp_vals[0],
                            },
                            {
                                "id": "12mm",
                                "label": "12 mm",
                                "costMarmoleria": marm_vals[1],
                                "costCmm": cmm_vals[1],
                                "cmmCurrency": "USD",
                                "cmmEstimated": False,
                                "psp": psp_vals[1],
                            },
                        ],
                    }
                )
            pending = []
            i += 4
            continue
        if group and not line.startswith(("IMPORTANTE", "S Satin", "Neto", "Doble", "❖", "CMM", "≈", "2,5", "concrete")) and "bookmatch" not in line:
            name, finish = split_name_and_finish(line)
            if name:
                pending.append((name, finish))
        i += 1


def mineral_12mm(block: str) -> None:
    # Names are split: "Blanco" / "Cana 24" / "115 173 311"
    lines = [line.strip() for line in block.splitlines() if line.strip()]
    i = 0
    while i < len(lines):
        if lines[i] == "Blanco" and i + 2 < len(lines) and re.match(r"^\d", lines[i + 2]):
            color = lines[i + 1].replace("◊", "").strip()
            marm, cmm, psp = [parse_amount(tok) for tok in lines[i + 2].split()]
            add_product(
                {
                    "id": slug(f"mineral-12mm-blanco-{color}"),
                    "name": f"Blanco {color}",
                    "family": "Superficies de minerales",
                    "group": "12 mm",
                    "material": "Mineral",
                    "finish": "",
                    "currency": "USD",
                    "variants": [
                        {
                            "id": "12mm",
                            "label": "12 mm",
                            "costMarmoleria": marm,
                            "costCmm": cmm,
                            "cmmCurrency": "USD",
                            "cmmEstimated": False,
                            "psp": psp,
                        }
                    ],
                }
            )
            i += 3
            continue
        i += 1


def granite_rows() -> None:
    rows = [
        ("Cuarzos", "Cuarzo", "USD", "Suggar White", [130, None, None, None], 206, "USD", False, 286),
        ("Cuarzos", "Cuarzo", "USD", "Absolute White", [180, None, None, None], 266, "USD", True, 396),
        ("Granitos nacionales", "Granito", "ARS", "Amadeus", [108000, None, None, None], 134, "USD", False, 270000),
        ("Granitos nacionales", "Granito", "ARS", "Amadeus Leather", [111000, None, None, None], 136, "USD", False, 277500),
        ("Granitos nacionales", "Granito", "ARS", "Amadeus Vena Fina", [127500, None, None, None], None, "USD", False, 318750),
        ("Granitos nacionales", "Granito", "ARS", "Amadeus Vena Fina Leather", [140000, None, None, None], None, "USD", False, 350000),
        ("Granitos nacionales", "Granito", "ARS", "Gris Mara", [89500, 81000, 68500, 61500], 120, "USD", False, 223750),
        ("Granitos nacionales", "Granito", "ARS", "Gris Mara Leather", [98500, 89500, None, None], 120, "USD", False, 246250),
        ("Granitos nacionales", "Granito", "ARS", "Gris Perla", [84500, 68500, 62000, 55500], 116, "USD", False, 211250),
        ("Granitos nacionales", "Granito", "ARS", "Gris Veteado", [None, 74500, None, None], None, "USD", False, 186250),
        ("Granitos nacionales", "Granito", "ARS", "Rumi Black", [None, 74500, None, None], None, "USD", False, 186250),
        ("Granitos nacionales", "Granito", "ARS", "Marrón Coco", [71000, 62500, None, None], 85.25, "USD", True, 177500),
        ("Granitos nacionales", "Granito", "ARS", "Rosa Antico", [71000, 62500, None, None], 85.25, "USD", True, 177500),
        ("Granitos nacionales", "Granito", "ARS", "Negro Boreal", [97500, 86500, None, None], 126, "USD", False, 243750),
        ("Granitos nacionales", "Granito", "ARS", "Black Cosmic", [97500, 86500, None, None], 126, "USD", False, 243750),
        ("Granitos nacionales", "Granito", "ARS", "Negro Boreal Triple o Doble Mesada", [102500, None, None, None], None, "USD", False, 256250),
        ("Granitos nacionales", "Granito", "ARS", "Negro Boreal Leather", [107000, None, None, None], 133, "USD", False, 267500),
        ("Granitos nacionales", "Granito", "ARS", "Rosa del Salto", [71000, 64500, 59500, 52000], 105, "USD", False, 177500),
        ("Granitos nacionales", "Granito", "ARS", "San Felipe", [71000, 64500, 59500, 52000], 105, "USD", False, 177500),
        ("Granitos nacionales", "Granito", "ARS", "Rojo Príncipe", [71000, 64500, 59500, 52000], 105, "USD", False, 177500),
        ("Granitos nacionales", "Granito", "ARS", "Sierra Chica", [80000, 71000, 66000, 54500], 112, "USD", False, 200000),
        ("Granitos nacionales", "Granito", "ARS", "Marrón Sierra Chica", [80000, 71000, 66000, 54500], 112, "USD", False, 200000),
        ("Granitos nacionales", "Granito", "ARS", "Ofertas a barrer", [None, 39500, 32000, 25000], 47.45, "USD", True, 98750),
        ("Granitos nacionales", "Granito", "ARS", "Otros granitos nacionales", [None, 71500, None, None], None, "USD", False, 178750),
        ("Granitos importados", "Granito", "USD", "Amarillos varios", [None, 85, None, None], 152, "USD", True, 213),
        ("Granitos importados", "Granito", "USD", "Be Black", [110, 100, 90, None], 182, "USD", True, 285),
        ("Granitos importados", "Granito", "USD", "Be Black Leather", [110, None, None, None], 182, "USD", False, 285),
        ("Granitos importados", "Granito", "USD", "Blanco Ceará", [100, None, None, None], 170, "USD", True, 250),
        ("Granitos importados", "Granito", "USD", "Blanco Dallas", [80, 70, 55, None], 146, "USD", True, 200),
        ("Granitos importados", "Granito", "USD", "Blanco di Capri", [None, 125, None, None], 200, "USD", True, 313),
        ("Granitos importados", "Granito", "USD", "Coffee Brown", [None, 125, None, None], 200, "USD", True, 313),
        ("Granitos importados", "Granito", "USD", "Ebony Crystal", [None, 110, None, None], 182, "USD", False, 275),
        ("Granitos importados", "Granito", "USD", "Giallo Antico", [None, 72, None, None], 136, "USD", False, 180),
        ("Granitos importados", "Granito", "USD", "Blanco Fortaleza", [None, 72, None, None], 136, "USD", False, 180),
        ("Granitos importados", "Granito", "USD", "Kashmire White", [None, 120, None, None], 194, "USD", True, 300),
        ("Granitos importados", "Granito", "USD", "Bianco Antico", [None, 120, None, None], 194, "USD", True, 300),
        ("Granitos importados", "Granito", "USD", "Lundhs Blue", [None, 285, None, None], 392, "USD", False, 713),
        ("Granitos importados", "Granito", "USD", "Lundhs Emerald", [None, 285, None, None], 392, "USD", False, 713),
        ("Granitos importados", "Granito", "USD", "Lundhs Antique", [None, 285, None, None], 392, "USD", False, 713),
        ("Granitos importados", "Granito", "USD", "Negro Absoluto", [200, 175, None, None], 290, "USD", True, 500),
        ("Granitos importados", "Granito", "USD", "Negro Brasil", [90, 80, 70, None], 158, "USD", False, 250),
        ("Granitos importados", "Granito", "USD", "Negro Brasil Flameado", [80, None, None, None], 146, "USD", False, 275),
        ("Granitos importados", "Granito", "USD", "Negro Brasil Leather", [100, None, None, None], 170, "USD", False, 275),
        ("Granitos importados", "Granito", "USD", "Negro Semi Absoluto", [None, 140, None, None], 218, "USD", False, 356),
        ("Granitos importados", "Granito", "USD", "Silver Grey", [None, 100, None, None], 170, "USD", True, 249),
        ("Granitos importados", "Granito", "USD", "Vincent Black", [None, 100, None, None], 170, "USD", True, 249),
        ("Granitos importados", "Granito", "USD", "Verde Ubatuba", [75, None, None, None], 140, "USD", True, 188),
    ]
    tier_names = ["extra", "estandar", "comercial", "oferta"]
    for family, material, currency, name, tiers, cmm, cmm_currency, estimated, psp in rows:
        slab = next((value for value in tiers if value is not None), None)
        add_product(
            {
                "id": slug(f"{family}-{name}"),
                "name": name,
                "family": family,
                "group": family,
                "material": material,
                "finish": "",
                "currency": currency,
                "slabTiers": {
                    tier_names[index]: value for index, value in enumerate(tiers) if value is not None
                },
                "variants": [
                    {
                        "id": "unico",
                        "label": "Lista",
                        "costMarmoleria": slab,
                        "costCmm": cmm,
                        "cmmCurrency": cmm_currency,
                        "cmmEstimated": estimated,
                        "psp": psp,
                    }
                ],
            }
        )


premium = TEXT.find("Superficie sinterizada de altas prestaciones")
grouped_products(
    TEXT[premium : TEXT.find("IMPORTANTE", premium)],
    "Superficies sinterizadas premium",
    "Sinterizado premium",
)
mineral_12mm(section_between("12 MM", "GRUPO 0 · 20 MM"))
grouped_products(
    section_between("GRUPO 0 · 20 MM", "N normal J jumbo"),
    "Superficies de minerales",
    "Mineral",
)
sinter = TEXT.find("Doble precio por espesor")
dual_thickness(TEXT[sinter : TEXT.find("S Satin", sinter)])
exclusivas = TEXT.find("Piedras Naturales Exclusivas")
grouped_products(
    TEXT[exclusivas : TEXT.find("❖ leather", exclusivas)],
    "Piedras naturales exclusivas",
    "Piedra natural",
)
exoticos = TEXT.find("Cuarcitas y Granitos Exóticos")
grouped_products(
    TEXT[exoticos : TEXT.find("❖ leather", exoticos)],
    "Cuarcitas y granitos exóticos",
    "Cuarcita o granito",
)
marmoles = TEXT.find("Mármoles y Calizas")
grouped_products(
    TEXT[marmoles : TEXT.find("❖ leather", marmoles)],
    "Mármoles y calizas",
    "Mármol o caliza",
)
travertinos = TEXT.find("Travertinos\nNeto")
grouped_products(
    TEXT[travertinos : TEXT.find("❖ leather", travertinos)],
    "Travertinos",
    "Travertino",
)
terrazzo = TEXT.find("Terrazzo\nNeto")
grouped_products(
    TEXT[terrazzo : TEXT.find("❖ leather", terrazzo)],
    "Terrazzo",
    "Terrazzo",
)
granite_rows()

# Sanity checks against the printed list.
by_name = {(p["family"], p["name"], p["group"]): p for p in products}
assert by_name[("Superficies sinterizadas premium", "Absolute Black M", "Grupo 0")]["variants"][0]["psp"] == 392
assert by_name[("Superficies de minerales", "Blanco Cana 24", "12 mm")]["variants"][0]["costMarmoleria"] == 115
assert by_name[("Superficies sinterizadas", "Calacatta Roma BM * K", "Grupo 0")]["variants"][1]["psp"] == 550
assert any(p["name"] == "Calacatta Clasico R J" for p in products)
assert any(p["name"] == "Alexandra R U" for p in products)
assert by_name[("Piedras naturales exclusivas", "Portoro Super", "Grupo 6")]["variants"][0]["psp"] == 4500
assert by_name[("Travertinos", "Travertino Lawrence Veta Apom Sin Tap", "Travertinos 2")]["variants"][0]["costCmm"] == 323
assert any(p["name"] == "Whitesands" for p in products)
assert any(p["name"].startswith("Rapolano") for p in products)

families: dict[str, int] = {}
for product in products:
    families[product["family"]] = families.get(product["family"], 0) + 1
print(json.dumps(families, ensure_ascii=False, indent=2))
print("total", len(products))

out = Path("/workspace/src/data/products.ts")
payload = json.dumps(products, ensure_ascii=False, indent=2)
out.write_text(
    "export type Currency = \"USD\" | \"ARS\";\n\n"
    "export type PriceVariant = {\n"
    "  id: string;\n"
    "  label: string;\n"
    "  costMarmoleria: number | null;\n"
    "  costCmm: number | null;\n"
    "  cmmCurrency: Currency;\n"
    "  cmmEstimated: boolean;\n"
    "  psp: number;\n"
    "};\n\n"
    "export type CatalogProduct = {\n"
    "  id: string;\n"
    "  name: string;\n"
    "  family: string;\n"
    "  group: string;\n"
    "  material: string;\n"
    "  finish: string;\n"
    "  currency: Currency;\n"
    "  slabTiers?: Partial<Record<\"extra\" | \"estandar\" | \"comercial\" | \"oferta\", number>>;\n"
    "  variants: PriceVariant[];\n"
    "};\n\n"
    "/** Lista BCR octubre 2026. Precios netos por m², sin IVA. */\n"
    f"export const catalogProducts: CatalogProduct[] = {payload};\n"
)
print("wrote", out)
