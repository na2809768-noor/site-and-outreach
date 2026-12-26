
import { isbot } from "isbot";
import { readSession } from "./session";
import { readCookie } from "./session-cookie";
import { SESSION_COOKIE } from "./constants";

export type Reason = "owner" | "head" | "prefetch" | "empty-agent" | "robot";
export type Verdict = { person: true } | { person: false; reason: Reason };

export async function classify(request: { headers: Headers; method?: string }): Promise<Verdict> {
  // 1. Owner
  try {
    const cookie = readCookie(request.headers, SESSION_COOKIE);
    const session = await readSession(cookie);

    if (session) {
      return { person: false, reason: "owner" };
    }
  } catch {
    // Database error: continue as a possible visitor.
  }

  // 2. HEAD request
  if (request.method?.toUpperCase() === "HEAD") {
    return { person: false, reason: "head" };
  }

  // 3. Prefetch
  const secPurpose = request.headers.get("sec-purpose") ?? "";
  const purpose = request.headers.get("purpose") ?? "";
  const nextPrefetch = request.headers.get("next-router-prefetch");

  if (
    /\bprefetch\b/i.test(secPurpose) ||
    /\bprefetch\b/i.test(purpose) ||
    nextPrefetch === "1"
  ) {
    return { person: false, reason: "prefetch" };
  }

  // 4. Empty user agent
  const userAgent = request.headers.get("user-agent") ?? "";

  if (!userAgent.trim()) {
    return { person: false, reason: "empty-agent" };
  }

  // 5. Robot
  if (isbot(userAgent)) {
    return { person: false, reason: "robot" };
  }

  return { person: true };
}
 