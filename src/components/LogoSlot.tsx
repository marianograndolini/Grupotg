import { company } from "@/data/catalog";

export function LogoSlot({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="logo-slot"
      data-logo-slot="grupo-tg"
      style={compact ? { width: 72, height: 72 } : undefined}
      aria-label={company.logoSrc ? company.logoAlt : "Espacio reservado para el logo de Grupo TG"}
    >
      {company.logoSrc ? (
        // El archivo se sirve desde public/ cuando company.logoSrc quede definido.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={company.logoSrc} alt={company.logoAlt} />
      ) : (
        <span>Logo</span>
      )}
    </div>
  );
}
