import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import ProposalTracker from "../../../components/ProposalTracker";
import ProposalView from "../../../components/ProposalView";
import { afterResponse } from "../../../lib/after";
import { getDb } from "../../../lib/db";
import { classify } from "../../../lib/filter";
import { readProposal } from "../../../lib/proposals";
import { recordDropped, safeWrite } from "../../../lib/safe-write";
import { newToken } from "../../../lib/tokens";

type Recipient = { id: number; name: string; token: string; proposal_slug: string };


// YOUR TURN start proposal-page

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
  referrer: "no-referrer",
};

async function lookupRecipient(token: string): Promise<Recipient | null> {
  const db = getDb();

  const result = await db.query(
    `SELECT
       r.id,
       r.name,
       r.token,
       p.slug AS proposal_slug
     FROM recipients r
     JOIN proposals p ON p.id = r.proposal_id
     WHERE r.token = $1
     LIMIT 1`,
    [token]
  );

  return result.rows[0] ?? null;
}

function rewriteTrackedLinks(html: string, token: string): string {
  return html.replace(
    /href=(["'])(\/go\/[^"']*)\1/g,
    (_match, quote, href) => {
      const separator = href.includes("?") ? "&" : "?";
      return `href=${quote}${href}${separator}r=${encodeURIComponent(token)}${quote}`;
    }
  );
}

// YOUR TURN end proposal-page


export default async function ProposalPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const recipient = await lookupRecipient(token);
  if (!recipient) notFound();
  const proposal = readProposal(recipient.proposal_slug);
  if (!proposal) notFound();

  let visitKey: string | null = null;
  // YOUR TURN start record-fetched
      
  const requestHeaders = await headers();
  const verdict = await classify({ headers: requestHeaders });

  if (
    !verdict.person &&
    (verdict.reason === "owner" || verdict.reason === "prefetch")
  ) {
    await recordDropped("proposal", verdict.reason);
  } else {
    visitKey = newToken();
    const key = visitKey;

    afterResponse(() =>
      safeWrite("proposal fetched", () =>
        getDb().query(
          `INSERT INTO proposal_visits (visit_key, recipient_id)
           VALUES ($1, $2)`,
          [key, recipient.id]
        )
      ).then(() => {})
    );
  }
  
  // Chapter 5.6. Record one fetched row per real fetch, with a visit key, after the response.
  // YOUR TURN end record-fetched

  return (
    <ProposalView proposal={proposal} rewrite={(html) => rewriteTrackedLinks(html, token)}>
      <ProposalTracker visitKey={visitKey} />
    </ProposalView>
  );
}
