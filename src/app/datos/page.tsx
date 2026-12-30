import { redirect } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { getCurrentUser } from "@/lib/auth";
import { DatosForm } from "./DatosForm";

export const dynamic = "force-dynamic";

export default async function DatosPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  if (!user.profileComplete) redirect("/perfil");

  return (
    <AppShell user={user}>
      <section className="mx-auto max-w-lg rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-6">
        <h1 className="font-serif text-3xl">Datos</h1>
        <p className="mt-2 text-[var(--muted)]">
          Estos datos aparecen en el presupuesto. Podés modificarlos cuando quieras.
        </p>
        <p className="mt-4 text-sm">
          <span className="text-[var(--muted)]">Mail: </span>
          {user.email}
        </p>
        <div className="mt-5">
          <DatosForm
            initial={{
              firstName: user.firstName,
              lastName: user.lastName,
              phone: user.phone,
            }}
          />
        </div>
      </section>
    </AppShell>
  );
}
