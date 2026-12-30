import { getCurrentUser, updateProfile } from "@/lib/auth";

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function phoneDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export async function PUT(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Tenés que ingresar para guardar tus datos." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    firstName?: string;
    lastName?: string;
    phone?: string;
  } | null;

  const firstName = clean(body?.firstName);
  const lastName = clean(body?.lastName);
  const phone = clean(body?.phone);

  if (firstName.length < 2 || lastName.length < 2) {
    return Response.json({ error: "Completá nombre y apellido." }, { status: 400 });
  }
  if (phoneDigits(phone).length < 8) {
    return Response.json({ error: "Ingresá un teléfono válido." }, { status: 400 });
  }

  const updated = await updateProfile(user.id, { firstName, lastName, phone });
  return Response.json({ user: updated }, { headers: { "cache-control": "private, no-store" } });
}
