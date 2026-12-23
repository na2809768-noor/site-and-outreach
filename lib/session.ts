import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { getDb } from "./db";
import { SESSION_DAYS } from "./constants";

export type Session = { id: string; expires_at: Date };

// Pre-wired. Compares two buffers in constant time. Different lengths are simply not equal.
export function safeEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b);
}

// Pre-wired. Logout deletes the row.
export async function deleteSession(id: string | undefined): Promise<void> {
  if (!id) return;
  await getDb().query("delete from sessions where id = $1", [id]);
}

// YOUR TURN start check-secret
export function checkSecret(given: string): boolean {
  const ownerSecret = process.env.OWNER_SECRET;

  if (!ownerSecret) return false;

  const givenHash = createHash("sha256").update(given).digest();
  const ownerHash = createHash("sha256").update(ownerSecret).digest();

  return safeEqual(givenHash, ownerHash);
}
// YOUR TURN end check-secret

// YOUR TURN start create-session
// YOUR TURN start create-session
export async function createSession(): Promise<Session> {
  const id = randomBytes(32).toString("base64url");

  const expires_at = new Date(
    Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000
  );

  await getDb().query(
    "insert into sessions (id, expires_at) values ($1, $2)",
    [id, expires_at]
  ); 

  return { id, expires_at };
}
// YOUR TURN end create-session
// YOUR TURN end create-session

// YOUR TURN start read-session
// Until chapter 4.10 there is no session: the owner is never recognised.
export async function readSession(cookieValue: string | undefined): Promise<Session | null> {
  if (!cookieValue) return null;

  const result = await getDb().query(
    "select id, expires_at from sessions where id = $1 and expires_at > now()",
    [cookieValue]
  );

  return result.rows[0] ?? null;
}
// YOUR TURN end read-session
