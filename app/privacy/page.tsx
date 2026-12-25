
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
  id: A unique identifier automatically assigned to each page view.
</p>
        <p>
          at: The date and time when a page view is recorded.
        </p>

        <p>
          path: The page visited by a visitor.
        </p>

        <p>
          referrer_host: I keep only the site name, never the full address.
        </p>

        <p>
  visitor: A short daily code made from the date, address and browser.
  It is not an address and not a person. It changes each day.
</p>

        <p>
          device: The device category used to visit the website.
        </p>

        <p>
  A dropped row is written when a view, proposal or click request
  is filtered out. It records whether the reason was robot,
  empty browser string, prefetch, HEAD request or my own visit.
  I keep these records to understand excluded requests.
  They never say who someone is.
</p> 

        <h2>What I do not store</h2>

        <p>
          My database never holds your IP address. My host, Vercel,
          sees it to deliver the page and has its own policy.
        </p>

        <p>I do not store your full browser string.</p>

        <p>I do not store your full referrer address.</p>

        <p>I do not store cookies for visitors.</p>

        <h2>Sessions and retention</h2>

        <p>
          The sessions table stores a random id, creation time
          and expiry time. It contains no name or visitor data.
          Expired rows are deleted when I run db/prune.sql.
        </p>

        <p>
          The session cookie is HttpOnly, lasts 30 days
          and is set only in the owner&apos;s  browser after login.
          Visitors do not receive this cookie.
        </p>

        <p>
          View records are kept for 12 months.
          I manually run db/prune.sql to delete older records.
        </p>
        <h2>Proposals and recipients</h2>

        <p>
          proposals: I store the title and slug of each proposal I write.
        </p>

        <p>
          recipients: I store the recipient&apos;s name, a random link token
          and the date the proposal link was created.
        </p>

        <p>
          proposal_visits: I store when a proposal link was fetched and
          opened, how many seconds it was visible and which sections were seen.
          These records are connected to the recipient&apos;s link.
        </p>

        <p>
          Proposal and recipient records stay until I delete them manually.
          Proposal visit records are also kept until manual deletion.
          From chapter 6.9 onward, visits older than 12 months are deleted
          using db/prune.sql.
        </p>
        {/* YOUR TURN end privacy-copy */}
      </PrivacyStored>
    </main>
  );
}
