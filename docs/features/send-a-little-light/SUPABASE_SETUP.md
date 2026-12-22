# Connecting the real database: a step-by-step guide

For the site's owner. Nothing here costs money: Supabase Free and Vercel Hobby only. About 20 minutes.

**Two rules for the whole guide:**

- **Secrets go only into `.env.local` on your computer and into Vercel's environment variables.** Never into a source file, a chat or a commit. `.env.local` is already ignored by Git.
- **Public and secret are different things:**

| Value                                                 | Kind       | Where it may go                                             |
| ----------------------------------------------------- | ---------- | ----------------------------------------------------------- |
| Project URL (`https://<ref>.supabase.co`)             | Not secret | `.env.local`, Vercel                                        |
| Publishable key (`sb_publishable_…`)                  | Public     | Only needed for the optional lock test (step 7)             |
| **Secret key (`sb_secret_…`)**                        | **Secret** | `.env.local` and Vercel only, **never with `NEXT_PUBLIC_`** |
| Database password                                     | **Secret** | A password manager. The site never uses it                  |
| **`CRON_SECRET`, `MESSAGE_SALT`** (you generate them) | **Secret** | `.env.local` and Vercel only                                |

## 1. Create the account and the project

1. Go to **https://supabase.com** and sign up (GitHub sign-in is fine). Do not enter a card.
2. Create a new project and choose **Free** ($0 / month). Free allows two active projects.
3. Settings to choose:
   - **Name:** `the-light-we-leave-on`
   - **Database password:** press _Generate a password_ and save it in a password manager. The site never needs it.
   - **Region:** **West Europe (London), `eu-west-2`**. See [why](ZERO_COST_LAUNCH.md#region). **This cannot be changed after the project is made.**
   - If asked about the **Data API**, keep it **on** (the site talks to the database through it). "Automatically expose new tables" may be on or off: the migration sets its own permissions either way.
4. Wait until the project says it is ready (a minute or two).

## 2. Run the migration

1. In the project, open **SQL Editor** → **New query**.
2. Open [`supabase/migrations/0001_messages.sql`](../../../supabase/migrations/0001_messages.sql) from this repository, copy the **whole file**, paste it in, and press **Run**.
3. You should see **Success**. If a notice says _pg_cron is not available_, that is fine: the site's daily tend deletes ended messages anyway.
4. Check: **Table Editor** shows `messages` and `message_reports`, both marked as having RLS enabled, both empty.

Running the file a second time is safe.

## 3. Find the two values the site needs

1. **Project URL:** the project's **Connect** button, or **Project Settings → Data API**. It looks like `https://abcdefghijklmnop.supabase.co`.
2. **Secret key:** **Project Settings → API Keys**. Use a **secret key** (starts `sb_secret_`), created there if none is listed. Do **not** use the legacy `service_role` JWT: Supabase is retiring those keys in early 2027, in the middle of the season.
3. (Optional, for step 7) **Publishable key:** the same page, starts `sb_publishable_`.

## 4. Make the two secrets of your own

In a terminal in this project, run this twice and keep both lines:

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

The first is `CRON_SECRET`, the second `MESSAGE_SALT`. Each is 43 random characters.

- `CRON_SECRET` lets Vercel's daily job (and only it) delete ended messages.
- `MESSAGE_SALT` scrambles visitors' network addresses in the rate limits, so they are never kept as they are.

## 5. Put them on your computer

Create a file called **`.env.local`** in the project folder (next to `package.json`). It is ignored by Git. Put in:

```sh
MESSAGE_STORE=supabase
SUPABASE_URL=https://<your-project-ref>.supabase.co
SUPABASE_SECRET_KEY=sb_secret_<…>
CRON_SECRET=<first value from step 4>
MESSAGE_SALT=<second value from step 4>
# Only for the lock test in step 7:
SUPABASE_PUBLISHABLE_KEY=sb_publishable_<…>
```

Check it is ignored: `git status` must **not** list `.env.local`.

## 6. Check the connection

```sh
npm run test:supabase
```

It makes a few test messages in the real project, checks keeping, reading, repeats, clashes, take back, reports, the end of the season and the database's own date limit, then deletes everything it made. **All tests should pass and none should be skipped** (the lock test is skipped only if `SUPABASE_PUBLISHABLE_KEY` is missing).

Then a real message, by hand:

1. Restart `npm run dev`, open `http://localhost:3000/send`, write a message, press **Create private link**.
2. In Supabase **Table Editor → messages** there is now one row: an id, a long scrambled `box`, nothing readable.
3. Open the link in a private window: the envelope, then the message.
4. Take it back from `/yours`: the row disappears, and the link says "This light is no longer on".

## 7. The lock test (optional, recommended)

With `SUPABASE_PUBLISHABLE_KEY` in `.env.local`, `npm run test:supabase` also proves that the public key can read and write **nothing** in either table.

## 8. Put them on Vercel

1. **https://vercel.com** → sign up with GitHub, plan **Hobby** (free). Import the `christmas` repository. Do not upgrade, do not enter a card.
2. **Settings → Environment Variables**, for the **Production** environment, add each as **Sensitive**:

| Name                   | Value                                           |
| ---------------------- | ----------------------------------------------- |
| `MESSAGE_STORE`        | `supabase`                                      |
| `SUPABASE_URL`         | the project URL                                 |
| `SUPABASE_SECRET_KEY`  | the `sb_secret_…` key                           |
| `CRON_SECRET`          | from step 4                                     |
| `MESSAGE_SALT`         | from step 4                                     |
| `NEXT_PUBLIC_SITE_URL` | the site's final address, e.g. `https://…` (U3) |

Do **not** add `SUPABASE_PUBLISHABLE_KEY` to Vercel: the site doesn't use it.

3. **The function region:** `vercel.json` already asks for **London (`lhr1`)**, next to the database. After the first deploy, check **Settings → Functions → Function Region** says London. Hobby allows one region.
4. **The daily job:** `vercel.json` schedules `/api/messages/tend` once a day between 00:05 and 00:59 UTC. **Settings → Cron Jobs** should list it after deploying. Vercel calls it with your `CRON_SECRET`.
5. Optional, free: **Firewall → Rate Limiting**, one rule (Hobby allows one): path starts with `/api/messages`, **60 requests per 60 seconds per IP**, with the action that answers "too many requests" (429). This backs up the site's own limits. Keep it generous: on mobile networks many phones share one address. If the dashboard shows a price before saving the rule, stop: it should be included on Hobby.
6. Redeploy (**Deployments → … → Redeploy**) so the variables take effect.

## 9. Check production

1. Make a message on the live site and open it on your phone. Then take it back.
2. **Settings → Cron Jobs → Run** the tend once. Its log line reads like `messages: tend: 0 kept, 0 ended and deleted, 0 reports`.
3. From your own computer only, with your secret, you can ask the same question at any time:

```sh
curl -H "Authorization: Bearer <CRON_SECRET>" https://<your-site>/api/messages/tend
```

It answers counts only, for example `{"kept":12,"ended":0,"reports":0,"room":50000}`.

## During the season

- **Every day or two, look at Table Editor → `message_reports`.** Each row holds the reported message and the reason. Then, in the SQL Editor:
  - Harmless, put it back: `update public.messages set state = 'live' where id = '<message_id>';`
  - Harmful, delete it now: `delete from public.messages where id = '<message_id>';`
  - Then remove the report: `delete from public.message_reports where id = '<report id>';`
- **Usage, without tracking anyone:** `select date_trunc('day', made) as day, count(*) from public.messages group by 1 order by 1;`
- **If the project ever says _Paused_** (Free pauses after a week without use; the daily tend should prevent it): press **Restore** on the project page. It is free. Messages are kept while paused, but links can't open until it is restored.
- **Space:** **Reports → Database** shows the size. The site stops making links at 50,000 messages (about 300 MB at the very largest), inside the Free 500 MB.

## After the season

On **1 February 2027**, once the daily tend has run:

1. SQL Editor: `select count(*) from public.messages; select count(*) from public.message_reports;` Both must be **0**. If not, run `delete from public.messages; delete from public.message_reports;`.
2. Then **pause** the project (Project Settings → General → Pause), or **delete** it if the feature won't return next year. Free projects have no backups, so deleting the project removes every trace.
