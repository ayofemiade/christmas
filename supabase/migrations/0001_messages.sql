-- Send a little light: private messages, for a Supabase Free project.
-- Run once, in the project's SQL Editor (paste the whole file and press Run). Running it again is safe.
--
-- Who can reach these tables:
--   * Only this site's server, with the project's secret key (sb_secret_…), which acts as service_role.
--   * The public key (sb_publishable_… or the legacy anon key) can read and write nothing: its roles are
--     given no privileges here, and row-level security is on with no policies, as a second lock.
-- Nothing in these tables can be read without the link: the message is locked with a key only the link holds.

-- 1. The messages -----------------------------------------------------------------------------------------
create table if not exists public.messages (
  id    text primary key check (id ~ '^[0-9a-f]{64}$'),  -- derived from the link; cannot be turned back into it
  box   text not null check (length(box) < 12000),       -- the message, locked (AES-256-GCM) with a key from the link
  back  text not null check (back ~ '^[0-9a-f]{64}$'),   -- SHA-256 of the take-back key
  made  timestamptz not null default now(),
  -- Nothing may outlive the season (D4), whatever the server sends.
  ends  timestamptz not null check (ends <= timestamptz '2027-02-01 00:00:00+00'),
  state text not null default 'live' check (state in ('live', 'reported'))
);
create index if not exists messages_ends on public.messages (ends);

-- 2. Reports: the reported message, readable by whoever looks after the site. Reporting is what allows it.
create table if not exists public.message_reports (
  id         uuid primary key default gen_random_uuid(),
  message_id text not null check (message_id ~ '^[0-9a-f]{64}$'),
  reason     text not null check (length(reason) <= 300),
  letter     jsonb not null,
  made       timestamptz not null default now(),
  ends       timestamptz not null check (ends <= timestamptz '2027-02-01 00:00:00+00')
);
create index if not exists message_reports_ends on public.message_reports (ends);

-- 3. Access ------------------------------------------------------------------------------------------------
alter table public.messages enable row level security;
alter table public.message_reports enable row level security;
-- Supabase gives anon and authenticated every privilege on new public tables by default. Take them away.
revoke all on table public.messages, public.message_reports from anon, authenticated, public;
-- And give the server exactly what it uses, so a future change to Supabase's defaults cannot break it.
grant select, insert, update, delete on table public.messages to service_role;
grant select, insert, delete on table public.message_reports to service_role;

-- 4. The end of the season ---------------------------------------------------------------------------------
-- The site's server deletes what has ended once a day (Vercel cron, /api/messages/tend), and refuses to show
-- an ended message at any time. This database job is a second way, if pg_cron can be turned on here.
do $$
begin
  create extension if not exists pg_cron;
  if exists (select 1 from cron.job where jobname = 'messages-end') then
    perform cron.unschedule('messages-end');
  end if;
  perform cron.schedule(
    'messages-end',
    '5 0 * * *',
    'delete from public.messages where ends <= now(); delete from public.message_reports where ends <= now();'
  );
exception when others then
  raise notice 'pg_cron is not available (%). The site''s daily tend still deletes ended messages.', sqlerrm;
end
$$;
