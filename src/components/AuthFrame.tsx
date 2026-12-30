import { company } from "@/data/catalog";
import { LogoSlot } from "./LogoSlot";

export function AuthFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen px-4 py-10 sm:py-16">
      <section className="mx-auto w-full max-w-md rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-6 shadow-[0_20px_60px_rgba(50,36,20,0.08)] sm:p-8">
        <div className="mb-6 flex items-center gap-4">
          <LogoSlot compact />
          <div>
            <p className="font-serif text-3xl leading-none">{company.name}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{company.tagline}</p>
          </div>
        </div>
        <h1 className="font-serif text-3xl">{title}</h1>
        <p className="mt-2 text-[var(--muted)]">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </section>
    </main>
  );
}
