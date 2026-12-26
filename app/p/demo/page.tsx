
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProposalView from "../../../components/ProposalView";
import { readProposal } from "../../../lib/proposals";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function DemoProposal() {
  // YOUR TURN start demo-page
  const proposal = readProposal("demo");

  if (!proposal) notFound();

  return (
    <ProposalView
      proposal={proposal}
      rewrite={(html) => html}
    />
  );
  // YOUR TURN end demo-page
}
