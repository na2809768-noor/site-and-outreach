import { getDb } from "../../../lib/db";
import { classify } from "../../../lib/filter";
import { isOpened } from "../../../lib/open-rule";
import { safeWrite } from "../../../lib/safe-write";

const MERGE_HEARTBEAT_SQL = `update proposal_visits
   set visible_seconds = greatest(visible_seconds, $2),
       sections_seen = array(select distinct unnest(sections_seen || $3::text[]))
 where visit_key = $1 and opened_at is not null`;

async function readEvent(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const parsed = JSON.parse(await request.text());
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body = await readEvent(request);

    if (
      body &&
      typeof body.visit_key === "string" &&
      body.visit_key.length > 0 &&
      body.visit_key.length <= 64
    ) {
      const visitKey = body.visit_key;

      if (body.kind === "opened") {
        const result = await getDb().query(
          `SELECT visit_key FROM proposal_visits WHERE visit_key = $1`,
          [visitKey]
        );

        if (result.rows.length > 0) {
          const verdict = await classify(request);

          if (verdict.person) {
            const visibleSeconds = Number(body.visibleSeconds) || 0;

            const opened = isOpened({
              jsRan: body.jsRan === true,
              visibleSeconds,
              actions: Number(body.actions) || 0,
              owner: false,
            });

            if (opened) {
              await safeWrite("proposal opened", () =>
                getDb().query(
                  `UPDATE proposal_visits
                   SET opened_at = now(),
                       visible_seconds = greatest(visible_seconds, $2)
                   WHERE visit_key = $1 AND opened_at IS NULL`,
                  [visitKey, visibleSeconds]
                )
              );
            }
          }
        }
      } else if (body.kind === "heartbeat") {
        const valid =
          Number.isInteger(body.visibleSeconds) &&
          (body.visibleSeconds as number) >= 0 &&
          Array.isArray(body.sections) &&
          body.sections.every((section) => typeof section === "string");

        if (valid) {
          const verdict = await classify(request);

          if (verdict.person) {
            await safeWrite("proposal heartbeat", () =>
              getDb().query(MERGE_HEARTBEAT_SQL, [
                visitKey,
                body.visibleSeconds,
                body.sections,
              ])
            );
          }
        }
      }
    }
  } catch (error) {
    console.error(`[proposal-event] ${(error as Error).message}`);
  }

  return new Response(null, { status: 204 });
} 