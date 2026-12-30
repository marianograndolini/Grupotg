import { LogoSlot } from "./LogoSlot";
import { ToolName } from "./ToolName";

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
      <section className="mx-auto w-full max-w-md border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8">
        <div className="mb-8">
          <LogoSlot />
          <ToolName className="mt-3 block text-lg text-[var(--ink)]" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-[var(--muted)]">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </section>
    </main>
  );
}
