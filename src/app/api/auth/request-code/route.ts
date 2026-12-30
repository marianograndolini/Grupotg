import { createLoginCode, isValidEmail, normalizeEmail } from "@/lib/auth";
import { sendLoginCode } from "@/lib/mail";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: string } | null;
  const email = normalizeEmail(body?.email ?? "");
  if (!isValidEmail(email)) {
    return Response.json({ error: "Ingresá un mail válido." }, { status: 400 });
  }

  const created = await createLoginCode(email);
  if ("error" in created) {
    return Response.json({ error: created.error }, { status: created.status });
  }

  try {
    const sent = await sendLoginCode(email, created.code);
    if (!sent.delivered && "error" in sent) {
      return Response.json({ error: sent.error }, { status: 503 });
    }
    if (!sent.delivered && "localCode" in sent) {
      return Response.json({
        ok: true,
        delivery: "local",
        localCode: sent.localCode,
        message: "El correo todavía no está conectado en esta vista local. Usá el código que aparece abajo.",
      });
    }
    return Response.json({
      ok: true,
      delivery: "email",
      message: "Te enviamos un código a tu mail.",
    });
  } catch {
    return Response.json({ error: "No se pudo enviar el código. Probá de nuevo." }, { status: 502 });
  }
}
