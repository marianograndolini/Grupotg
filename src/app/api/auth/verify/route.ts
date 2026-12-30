import { isValidEmail, normalizeEmail, sessionCookie, verifyLoginCode } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: string; code?: string } | null;
  const email = normalizeEmail(body?.email ?? "");
  const code = (body?.code ?? "").trim();
  if (!isValidEmail(email) || !/^\d{6}$/.test(code)) {
    return Response.json({ error: "Ingresá el mail y el código de 6 dígitos." }, { status: 400 });
  }

  const result = await verifyLoginCode(email, code);
  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  return Response.json(
    { ok: true, profileComplete: result.user.profileComplete },
    { headers: { "set-cookie": sessionCookie(result.token), "cache-control": "private, no-store" } },
  );
}
