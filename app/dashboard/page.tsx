import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  BarsPanel,
  ClicksPanel,
  FilteredTile,
  FunnelPanel,
  ProposalsPanel,
  TablePanel,
  TrafficPanel,
} from "../../components/Panels";
import LogoutButton from "../../components/LogoutButton";
import ReachoutForm from "../../components/ReachoutForm";
import { getDb } from "../../lib/db";
import { defaultRange } from "../../lib/range";
import { listRecentReachouts, listRecipients } from "../../lib/reachouts";
import { readSession } from "../../lib/session";
import { siteUrl } from "../../lib/site-url";
import { links } from "../../links";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard", robots: { index: false, follow: false } };

export default async function Dashboard() {
  // YOUR TURN start dashboard-guard
  const cookieStore = await cookies();
const session = await readSession(cookieStore.get("session")?.value);

if (!session) {
  redirect("/login");
}
  // Chapter 4.10. Without a valid session, go to /login. Until you do, everyone is sent there.
  
  // YOUR TURN end dashboard-guard

  const range = defaultRange();
  const db = getDb();
  const [recipients, recent] = await Promise.all([listRecipients(db).catch(() => []), listRecentReachouts(db).catch(() => [])]);

  return (
    <main className="wide">
      <h1>Dashboard</h1>
      <LogoutButton />

            {/* YOUR TURN start dashboard-outreach-layout */}
      <section>
        <h2>Outreach</h2>
        <ProposalsPanel range={range} />
      </section>
      {/* YOUR TURN end dashboard-outreach-layout */}
      {/* YOUR TURN start reachout-form */}
<section>
  <h2>Log a reach-out</h2>

  <ReachoutForm
    recipients={recipients}
    linkSlugs={Object.keys(links)}
    baseUrl={siteUrl()}
  />

  <p>Note: what I said, in five words.</p>

  <h3>Recent reach-outs</h3>

  {recent.length === 0 ? (
    <p>No reach-outs logged yet.</p>
  ) : (
    <div className="panel-grid">
      {recent.map((item) => (
        <article className="panel" key={item.id}>
          <p>{item.name}</p>
          <p>{item.channel}</p>
          <p>{new Date(item.sent_at).toLocaleString()}</p>
        </article>
      ))}
    </div>
  )}
</section>
{/* YOUR TURN end reachout-form */} 

      {/* YOUR TURN start dashboard-traffic-layout */}
      {null}
      {/* YOUR TURN end dashboard-traffic-layout */}

      {/* YOUR TURN start dashboard-panels */}
<section>
  <h2>Traffic overview</h2>

  <div className="panel-grid">
    <TablePanel
      id="views-per-day"
      route="views-per-day"
      question="How many views each day?"
      range={range}
     columns={[
  { key: "day", label: "Day" },
  { key: "views", label: "Views" },
]}
    />

    <TablePanel
      id="visitors-per-day"
      route="visitors-per-day"
      question="How many visitors each day?"
      range={range}
     columns={[
  { key: "day", label: "Day" },
  { key: "visitors", label: "Visitors" },
]}
    />

    <TablePanel
      id="top-pages"
      route="top-pages"
      question="Which pages are most popular?"
      range={range}
      columns={[
  { key: "path", label: "Page" },
  { key: "views", label: "Views" },
]}
    />

    <TablePanel
      id="referrers"
      route="referrers"
      question="Where do visitors come from?"
      range={range}
     columns={[
  { key: "referrer", label: "Referrer" },
  { key: "views", label: "Views" },
]}
    />
  </div>

  <p>
    Date range: {range.from} to {range.to}
  </p>
  <p>Time zone: UTC</p>
  <p>Visitors total means visitor-days: one visitor can count once on each day.</p>
</section>
{/* YOUR TURN end dashboard-panels */}
    </main>
  );
}
