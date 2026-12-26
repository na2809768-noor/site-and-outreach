import { NextRequest } from "next/server";
import { afterResponse } from "../../../lib/after";
import { getDb } from "../../../lib/db";
import { classify } from "../../../lib/filter";
import { recordDropped, safeWrite } from "../../../lib/safe-write";
import { findLink } from "../../../links";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // The target comes from links.ts, in code. It is never read from the request.
  const target = findLink(slug);

  // YOUR TURN start go-redirect
  // Chapter 6.3. The starter answers 307 and nothing else. Add what is missing, and the 404 page.
  if (!target) {
  return new Response('Not found. <a href="/">Go home</a>', {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

const response = new Response(null, {
  status: 307,
  headers: {
    Location: target,
    "Cache-Control": "no-store",
  },
});
  // YOUR TURN end go-redirect

  // YOUR TURN start go-filter
  // Chapter 6.3. Ask classify once. Read ?r= and keep it only when it is a known recipient.
 const verdict = await classify(request);

if (!verdict.person) {
  afterResponse(() => recordDropped("click", verdict.reason));
  return response;
}

const recipientToken = request.nextUrl.searchParams.get("r");
  // YOUR TURN end go-filter

  // YOUR TURN start go-record
afterResponse(async () => {
  await safeWrite("click", async () => {
    const db = getDb();
    let recipientId: number | null = null;

    if (recipientToken) {
      const result = await db.query(
        "select id from recipients where token = $1 limit 1",
        [recipientToken],
      );

      if (result.rows.length > 0) {
        recipientId = Number(result.rows[0].id);
      }
    }

    await db.query(
      "insert into clicks (slug, recipient_id) values ($1, $2)",
      [slug, recipientId],
    );
  });
});
  // YOUR TURN end go-record

  return response;
}

export const HEAD = GET;
