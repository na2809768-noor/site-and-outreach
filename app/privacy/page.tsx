
import PrivacyStored from "../../components/PrivacyStored";

export const metadata = { title: "Privacy" };

export default function Privacy() {
  return (
    <main>
      <h1>Privacy</h1>
      <PrivacyStored>
                {/* YOUR TURN start privacy-copy */}
        <h2>What I store</h2>

        <p>
          views: I store a unique id, date and time, page path, referrer
          website name, a daily visitor code and device category for each
          recorded page view.
        </p>

        <p>
          visitor: This is a short daily code made from the date, address
          and browser. It is not an address or a person&apos;s identity. It
          changes each day.
        </p>

        <p>
          dropped: When a view, proposal or click request is filtered out,
          I record the time and reason: robot, empty browser string,
          prefetch, HEAD request or my own visit.
        </p>

        <p>
          sessions: I store a random session id, creation time and expiry
          time for the site owner&apos;s login. It contains no visitor data.
        </p>

        <h2>Proposals and recipients</h2>

        <p>
          proposals: I store the title and slug of each proposal.
        </p>

        <p>
          recipients: I store a recipient&apos;s name, a random link token
          and the date their proposal link was created.
        </p>

        <p>
      proposal visits (proposal_visits): I store when a proposal link was fetched and
          opened, how long it was visible, which sections were seen,
          a visit key and the recipient link connected to the visit.
        </p>

        <h2>Clicks and reach-outs</h2>

        <p>
          clicks: I store the time of a click, the link slug and, when
          available, the recipient id if the link carried a recipient code.
          Public clicks do not have a recipient id.
        </p>

        <p>
          reachouts: I store when I sent a reach-out, the recipient,
          the channel I used and my own short note about what I said.
          My note may contain a person&apos;s name or other details I choose
          to write.
        </p>

        <h2>What I do not store</h2>

        <p>
          My database never holds your raw IP address. My host, Vercel,
          sees it to deliver the page and has its own privacy policy.
        </p>

        <p>I do not store your full browser string.</p>

        <p>I do not store your full referrer address.</p>

        <p>I do not store cookies for visitors.</p>

        <h2>Sessions and retention</h2>

        <p>
          The session cookie is HttpOnly, lasts 30 days and is set only
          in the site owner&apos;s browser after login. Visitors do not
          receive this cookie.
        </p>

        <p>
         I keep analytics and outreach records in views, dropped, proposal_visits, clicks and reachouts for up to 12 months. I manually run db/prune.sql to delete records older than 12 months. Expired owner login sessions are also deleted. Proposal and recipient records are not currently deleted by this cleanup script.
        </p>
        {/* YOUR TURN end privacy-copy */}
      </PrivacyStored>
    </main>
  );
}
