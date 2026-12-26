-- The tables of the site. Safe to run again and again: every table is "create table if not exists".
-- Run it with: node db/migrate.mjs

-- YOUR TURN start views-table
create table if not exists views (
  id bigserial primary key,
  at timestamptz not null default now(),
  path text not null,
  referrer_host text,
  visitor text not null,
  device text not null
);
-- Chapter 4.4. Make the views table. These five column names are fixed: at, path, referrer_host, visitor, device.
-- YOUR TURN end views-table

-- Pre-wired: what the filters dropped, so the dashboard can show the filtered share.
create table if not exists dropped (
  id bigserial primary key,
  at timestamptz not null default now(),
  surface text not null,           -- 'view', 'proposal' or 'click'
  reason text not null             -- 'robot', 'empty-agent', 'prefetch', 'head' or 'owner'
);

-- Pre-wired: the owner's login sessions (chapter 4.10).
create table if not exists sessions (
  id text primary key,             -- 32 random bytes, base64url
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

-- YOUR TURN start proposals-recipients
-- Chapter 5.4. Make the proposals and recipients tables.

create table if not exists proposals (
  id bigserial primary key,
  slug text not null unique,
  title text not null
);

create table if not exists recipients (
  id bigserial primary key,
  proposal_id bigint not null references proposals(id),
  name text not null,
  token text not null unique,
  created_at timestamptz not null default now()
);

-- YOUR TURN end proposals-recipients
-- YOUR TURN start proposal-visits
create table if not exists proposal_visits (
  id bigserial primary key,
  recipient_id bigint not null references recipients(id),
  visit_key text not null unique,
  fetched_at timestamptz not null default now(),
  opened_at timestamptz,
  visible_seconds integer not null default 0,
  sections_seen text[] not null default '{}'::text[]
);
-- YOUR TURN end proposal-visits

-- YOUR TURN start clicks-table
create table if not exists clicks (
  id bigserial primary key,
  at timestamptz not null default now(),
  slug text not null,
  recipient_id bigint references recipients(id)
);
-- YOUR TURN end clicks-table

-- YOUR TURN start reachouts-table
create table if not exists reachouts (
  id bigserial primary key,
  sent_at timestamptz not null default now(),
  recipient_id bigint not null references recipients(id),
  channel text not null,
  note text not null
);
-- YOUR TURN end reachouts-table 
