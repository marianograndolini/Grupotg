import { redirect } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function QuotePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  if (!user.profileComplete) redirect("/perfil");

  return (
    <AppShell user={user}>
      <QuoteBuilder user={user} />
    </AppShell>
  );
}
