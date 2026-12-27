import type { Db } from "./db";
import { CHANNELS, NOTE_MAX_CHARACTERS } from "./constants";

export type Channel = (typeof CHANNELS)[number];
export type ReachoutInput = { recipientId?: unknown; channel?: unknown; note?: unknown };
export type ReachoutValue = { recipientId: number; channel: Channel; note: string | null };
export type Validation = { ok: true; value: ReachoutValue } | { ok: false; error: string };

// YOUR TURN start reachout-validate
export async function validateReachout(db: Db, input: ReachoutInput): Promise<Validation> {
  if (
    typeof input.recipientId !== "number" ||
    !Number.isSafeInteger(input.recipientId) ||
    input.recipientId <= 0
  ) {
    return { ok: false, error: "Please select a valid recipient." };
  }

  const recipient = await db.query(
    "select id from recipients where id = $1",
    [input.recipientId],
  );

  if (recipient.rows.length === 0) {
    return { ok: false, error: "The selected recipient does not exist." };
  }

  if (
    typeof input.channel !== "string" ||
    !(CHANNELS as readonly string[]).includes(input.channel)
  ) {
    return {
      ok: false,
      error: "Channel must be linkedin, email, whatsapp or other.",
    };
  }

  const note = input.note === "" || input.note === undefined
    ? null
    : input.note;

  if (note !== null && typeof note !== "string") {
    return { ok: false, error: "Note must be text." };
  }

  if (typeof note === "string" && note.length > NOTE_MAX_CHARACTERS) {
    return {
      ok: false,
      error: `Note must be ${NOTE_MAX_CHARACTERS} characters or fewer.`,
    };
  }

  return {
    ok: true,
    value: {
      recipientId: input.recipientId,
      channel: input.channel as Channel,
      note,
    },
  };
}
// YOUR TURN end reachout-validate

// Pre-wired.
export async function createReachout(db: Db, value: ReachoutValue): Promise<number> {
  const result = await db.query(
    "insert into reachouts (recipient_id, channel, note) values ($1, $2, $3) returning id",
    [value.recipientId, value.channel, value.note],
  );
  return Number(result.rows[0].id);
}

export type RecipientOption = { id: number; name: string; token: string; proposal_slug: string };
export type RecentReachout = { id: number; name: string; channel: string; sent_at: string };

// Pre-wired. The dashboard is behind the login, so it may read tokens.
export async function listRecipients(db: Db): Promise<RecipientOption[]> {
  const result = await db.query(
    `select r.id, r.name, r.token, p.slug as proposal_slug
       from recipients r join proposals p on p.id = r.proposal_id
      order by r.created_at desc, r.id desc`,
  );
  return result.rows.map((row: RecipientOption) => ({ ...row, id: Number(row.id) }));
}

export async function listRecentReachouts(db: Db, limit = 10): Promise<RecentReachout[]> {
  const result = await db.query(
    `select ro.id, r.name, ro.channel, ro.sent_at
       from reachouts ro join recipients r on r.id = ro.recipient_id
      order by ro.sent_at desc, ro.id desc limit $1`,
    [limit],
  );
  return result.rows.map((row: RecentReachout) => ({ ...row, id: Number(row.id) }));
}
