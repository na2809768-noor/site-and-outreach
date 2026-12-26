// This file has no imports on purpose: scripts/new-recipient.mjs loads it directly.

// YOUR TURN start new-token
export function newToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));

  return Buffer.from(bytes).toString("base64url");
}
// YOUR TURN end new-token