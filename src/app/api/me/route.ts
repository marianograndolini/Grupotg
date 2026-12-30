import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ user: null }, { status: 401, headers: { "cache-control": "private, no-store" } });
  }
  return Response.json({ user }, { headers: { "cache-control": "private, no-store" } });
}
