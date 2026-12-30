import { company } from "@/data/catalog";

export function LogoSlot({ variant = "header" }: { variant?: "header" | "quote"; compact?: boolean }) {
  if (variant === "quote") {
    return (
      <div className="brand-mark brand-mark-quote" data-logo-slot="grupo-tg" aria-label={company.logoAlt}>
        {company.wordmark}
        <span>{company.tagline}</span>
      </div>
    );
  }

  return (
    <div className="brand-mark brand-mark-header" data-logo-slot="grupo-tg" aria-label={company.logoAlt}>
      {company.wordmark}
    </div>
  );
}
