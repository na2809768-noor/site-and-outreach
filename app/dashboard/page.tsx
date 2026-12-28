
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  BarsPanel,
  ProposalsPanel,
  TrafficPanel,
    ClicksPanel,
  FilteredTile,
  FunnelPanel,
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
export const metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function Dashboard() {
  // YOUR TURN start dashboard-guard
  const cookieStore = await cookies();
  const session = await readSession(cookieStore.get("session")?.value);

  if (!session) {
    redirect("/login");
  }
  // YOUR TURN end dashboard-guard

  const range = defaultRange();
  const db = getDb();

  const [recipients, recent] = await Promise.all([
    listRecipients(db).catch(() => []),
    listRecentReachouts(db).catch(() => []),
  ]);

  return (
    <main className="wide">
      <h1>Dashboard</h1>

      <LogoutButton />
      {/* YOUR TURN start dashboard-outreach-layout */}
      <section>
        <h2>Outreach</h2>
        <div className="panel-grid">
          <FilteredTile range={range} />
          <ProposalsPanel range={range} />
          <ClicksPanel range={range} />
          <FunnelPanel range={range} />
        </div>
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
      <section>
        <h2>Traffic overview</h2>

        <div className="panel-grid">
          <TrafficPanel range={range} />

          <BarsPanel
            id="top-pages"
            route="top-pages"
            question="Which pages are most popular?"
            labelKey="path"
            range={range}
          />

          <BarsPanel
            id="referrers"
            route="referrers"
            question="Where do visitors come from?"
            labelKey="referrer"
            range={range}
          />

          <BarsPanel
            id="blog-reads"
            route="blog-reads"
            question="Which articles are being read?"
            labelKey="path"
            range={range}
          />
        </div>

        <p>
          Date range: {range.from} to {range.to}
        </p>
        <p>Time zone: UTC</p>
        <p>
          Visitors total means visitor-days: one visitor can count once on
          each day.
        </p>
      </section>
      {/* YOUR TURN end dashboard-traffic-layout */}
    </main>
  );
}
