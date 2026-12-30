import { createHash, randomBytes, randomInt, randomUUID, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "./db";

export const SESSION_COOKIE = "tg_session";
const SESSION_DAYS = 30;
const CODE_TTL_MINUTES = 10;
const MAX_CODE_ATTEMPTS = 5;
const MAX_CODES_PER_WINDOW = 5;

export type SessionUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  profileComplete: boolean;
};

type UserRow = {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
};

function hashValue(value: string, salt: string): string {
  return createHash("sha256").update(`${salt}:${value}`).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function profileIsComplete(user: Pick<SessionUser, "firstName" | "lastName" | "phone">): boolean {
  return user.firstName.trim() !== "" && user.lastName.trim() !== "" && user.phone.trim() !== "";
}

function toSessionUser(row: UserRow): SessionUser {
  const user = {
    id: row.id,
    email: row.email,
    firstName: row.first_name ?? "",
    lastName: row.last_name ?? "",
    phone: row.phone ?? "",
    profileComplete: false,
  };
  user.profileComplete = profileIsComplete(user);
  return user;
}

export async function createLoginCode(email: string): Promise<{ code: string } | { error: string; status: number }> {
  const recent = await sql<{ count: string }>(
    `select count(*)::text as count
     from login_codes
     where email = $1 and created_at > now() - interval '15 minutes'`,
    [email],
  );
  if (Number(recent[0]?.count ?? 0) >= MAX_CODES_PER_WINDOW) {
    return { error: "Pediste demasiados códigos. Esperá unos minutos y volvé a intentar.", status: 429 };
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const salt = randomBytes(16).toString("hex");
  await sql(
    `insert into login_codes (id, email, code_hash, salt, expires_at)
     values ($1, $2, $3, $4, now() + ($5 || ' minutes')::interval)`,
    [randomUUID(), email, hashValue(code, salt), salt, String(CODE_TTL_MINUTES)],
  );
  return { code };
}

export async function verifyLoginCode(
  email: string,
  code: string,
): Promise<{ user: SessionUser; token: string } | { error: string; status: number }> {
  const rows = await sql<{
    id: string;
    code_hash: string;
    salt: string;
    attempts: number;
    expires_at: string;
    consumed_at: string | null;
  }>(
    `select id, code_hash, salt, attempts, expires_at, consumed_at
     from login_codes
     where email = $1
     order by created_at desc
     limit 1`,
    [email],
  );
  const current = rows[0];
  if (!current || current.consumed_at) {
    return { error: "No hay un código vigente. Pedí uno nuevo.", status: 400 };
  }
  if (new Date(current.expires_at).getTime() < Date.now()) {
    return { error: "El código venció. Pedí uno nuevo.", status: 400 };
  }
  if (current.attempts >= MAX_CODE_ATTEMPTS) {
    return { error: "El código quedó bloqueado. Pedí uno nuevo.", status: 400 };
  }

  const matches = safeEqual(current.code_hash, hashValue(code.trim(), current.salt));
  if (!matches) {
    await sql(`update login_codes set attempts = attempts + 1 where id = $1`, [current.id]);
    return { error: "El código no coincide.", status: 400 };
  }

  await sql(`update login_codes set consumed_at = now() where id = $1`, [current.id]);

  const existing = await sql<UserRow>(
    `select id, email, first_name, last_name, phone from users where email = $1`,
    [email],
  );
  let userRow = existing[0];
  if (!userRow) {
    const id = randomUUID();
    await sql(`insert into users (id, email) values ($1, $2)`, [id, email]);
    userRow = { id, email, first_name: null, last_name: null, phone: null };
  }

  const token = randomBytes(32).toString("hex");
  await sql(
    `insert into sessions (id, user_id, token_hash, expires_at)
     values ($1, $2, $3, now() + ($4 || ' days')::interval)`,
    [randomUUID(), userRow.id, hashValue(token, "session"), String(SESSION_DAYS)],
  );

  return { user: toSessionUser(userRow), token };
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const rows = await sql<UserRow>(
    `select u.id, u.email, u.first_name, u.last_name, u.phone
     from sessions s
     join users u on u.id = s.user_id
     where s.token_hash = $1 and s.expires_at > now()`,
    [hashValue(token, "session")],
  );
  return rows[0] ? toSessionUser(rows[0]) : null;
}

export async function destroyCurrentSession(): Promise<void> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return;
  await sql(`delete from sessions where token_hash = $1`, [hashValue(token, "session")]);
}

export async function updateProfile(
  userId: string,
  input: { firstName: string; lastName: string; phone: string },
): Promise<SessionUser> {
  const rows = await sql<UserRow>(
    `update users
     set first_name = $2, last_name = $3, phone = $4, updated_at = now()
     where id = $1
     returning id, email, first_name, last_name, phone`,
    [userId, input.firstName, input.lastName, input.phone],
  );
  return toSessionUser(rows[0]);
}

export function sessionCookie(token: string): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export function clearSessionCookie(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}
