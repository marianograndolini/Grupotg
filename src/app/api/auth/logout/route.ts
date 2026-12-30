import { clearSessionCookie, destroyCurrentSession } from "@/lib/auth";

export async function POST() {
  await destroyCurrentSession();
  return Response.json(
    { ok: true },
    { headers: { "set-cookie": clearSessionCookie(), "cache-control": "private, no-store" } },
  );
}
