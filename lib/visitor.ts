
import { createHmac } from "node:crypto";

// YOUR TURN start daily-hash
export function dailyVisitorHash(date: string | Date, ip: string, userAgent: string): string {
  const day = date instanceof Date
    ? date.toISOString().slice(0, 10)
    : date;

  const secret = process.env.VISITOR_SECRET;

  if (!secret) {
    throw new Error("VISITOR_SECRET is missing.");
  }

  return createHmac("sha256", secret)
    .update(`${day}|${ip}|${userAgent}`)
    .digest("hex")
    .slice(0, 16);
}
// YOUR TURN end daily-hash
