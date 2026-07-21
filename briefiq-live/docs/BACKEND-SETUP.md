# BriefIQ — Backend setup (Supabase + Stripe + AI proxy on Netlify)

The site ships **backend-off**: everything (offline engine, local sessions, waitlist)
works as pure static files. This guide turns on real auth, billing and the
platform-AI proxy. Nothing here is required for the free/offline product.

Architecture: static site + Netlify Functions in `netlify/functions/`
(zero npm dependencies — plain `fetch` + `crypto`), Supabase for auth + data,
Stripe hosted Checkout for billing. `netlify.toml` maps them to `/api/*`.

---

## 1. Supabase project

1. Create a project at supabase.com → note the **Project URL** and the **anon** and **service_role** keys (Settings → API).
2. Enable **Google** provider (Authentication → Providers → Google) and keep **Email** enabled for magic links. Set the site URL + redirect URLs (Authentication → URL configuration) to your deployed domain.
3. Run this SQL (SQL editor):

```sql
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  name text,
  plan text not null default 'free',
  role text not null default 'member',   -- 'owner' unlocks admin.html
  stripe_customer text,
  plan_updated_at timestamptz
);
alter table profiles enable row level security;
create policy "read own profile" on profiles for select using (auth.uid() = id);
-- writes happen only via the service role (webhook / functions)

create table if not exists waitlist (
  email text not null,
  plan text not null,
  at timestamptz not null default now(),
  primary key (email, plan)
);
alter table waitlist enable row level security;   -- service-role writes only

create table if not exists ai_usage (
  user_id uuid not null,
  day date not null,
  count int not null default 0,
  primary key (user_id, day)
);
alter table ai_usage enable row level security;   -- service-role writes only
```

4. Make yourself owner (after your first sign-in): `update profiles set role='owner' where email='you@…';`

## 2. Stripe

1. Create three recurring **Prices** (Pro $20 / Team $99 / Agency $199 monthly) → copy the `price_…` ids.
2. Add a webhook endpoint → `https://<your-site>/api/stripe-webhook`, events:
   `checkout.session.completed`, `customer.subscription.deleted` → copy the signing secret.

## 3. Netlify environment variables

| Var | Value |
|---|---|
| `SUPABASE_URL` | https://\<ref\>.supabase.co |
| `SUPABASE_SERVICE_KEY` | service_role key (server-only) |
| `SITE_URL` | https://\<your-site\> |
| `STRIPE_SECRET_KEY` | sk_live_… / sk_test_… |
| `STRIPE_WEBHOOK_SECRET` | whsec_… |
| `STRIPE_PRICE_PRO` / `STRIPE_PRICE_TEAM` / `STRIPE_PRICE_AGENCY` | price_… ids |
| `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` / `GEMINI_API_KEY` | platform keys for the AI proxy |
| `AI_DAILY_LIMIT` | optional, default 50 requests/user/day |

## 4. Flip the client on

In `js/backend.js` set `ENABLED: true` and fill `SUPABASE_URL` + `SUPABASE_ANON_KEY`.
Deploy. The client then:
- POSTs waitlist signups to `/api/waitlist` (localStorage copy kept as offline fallback)
- Routes platform-AI calls through `/api/ai` for signed-in users (server re-verifies the plan
  and rate-limits; bring-your-own-key stays fully client-side and free)
- Can read server-verified `{plan, role}` from `/api/me` — **treat localStorage plan values
  as display cache only**; anything that gates paid features server-side must check `/api/me`
  or be enforced inside the functions (as `/api/ai` already does)

## 5. What is still TODO when you provision the backend

- **login.html / index #login**: swap the local email sign-in for Supabase Auth
  (`supabase.auth.signInWithOAuth({provider:'google'})` + `signInWithOtp({email})`),
  then store `session.access_token` via `BriefIQBackend.setToken(...)` and keep writing
  the same `briefiq_session` shape `{id,name,email,provider,at}` so `app.js`,
  `site-runtime.js` and `owner.js` keep working untouched. Until then the existing
  local sign-in remains active and clearly local.
- **admin.html**: check `(await BriefIQBackend.me()).role === 'owner'` on load when the
  backend is enabled; keep the current localStorage admin data as "local mode" with the
  existing banner. Server-side enforcement matters only for server data (all function
  endpoints already ignore client claims).
- **checkout**: call `/api/checkout` from the pricing/checkout page for signed-in users
  and redirect to `data.url` (Stripe hosted page). The current waitlist stays as the
  no-backend behavior.

## 6. Local testing

`npx netlify dev` from the repo root runs the static site + functions together
(fill a `.env` with the vars above). The plain static server (`python3 -m http.server`)
keeps working for everything except `/api/*`.
