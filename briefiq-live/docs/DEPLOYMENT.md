# Going Live — Exactly What You Need

## Recommended startup stack
| Need | Tool | Why |
|------|------|-----|
| Web host | **Vercel** | Drag-and-drop static deploy today; serverless functions when you add the API proxy; free tier is enough to launch |
| Domain | Namecheap / Cloudflare Registrar | Connect to Vercel in one screen |
| Database + Auth + File storage | **Supabase** | Postgres + email/Google login + storage in one service; the app's Store schema maps 1:1 to tables |
| Payments | **Stripe** | Subscriptions (Free/Pro/Studio), customer portal, tax handling |
| Transactional email | **Resend** | Signup confirmations, receipts, exports-by-email |
| Analytics | **PostHog** (or GA4) | Funnels (landing → analyse → save → upgrade), session replays, feature flags |
| Admin dashboard | Supabase Studio at first; Retool/Forest Admin later | User counts, usage, plan management without building UI |

## Step-by-step
1. **Today (no backend):** push this folder to GitHub → import to Vercel → connect domain. The app is fully usable: offline engine, Manual Mode, BYO API keys.
2. **Accounts & projects (week 1–2):** create Supabase project; tables below; swap `Store`'s four methods in `js/app.js` for `supabase-js` calls; add Supabase Auth (email + Google) with a simple login gate on `app.html`.
3. **Server-side AI proxy (week 2):** move the three connector calls into Vercel serverless functions (`/api/openai`, `/api/anthropic`, `/api/gemini`). Each function reads the key from environment variables and forwards `{system,user}`. The connector files only need their URL changed — the contract stays identical.
4. **Payments (week 3):** Stripe Checkout for Pro/Studio; store `plan` on the user row; gate live-AI modes and unlimited analyses by plan.
5. **Email + analytics:** Resend for auth/receipt emails; PostHog snippet on both pages.

## Database tables (Supabase / Postgres)
```
users            (id, email, name, plan, created_at)                  ← Supabase Auth
projects         (id, user_id, title, created_at, updated_at)
brief_inputs     (id, project_id, jsonb inputs)                       ← the collectInputs() shape
ai_outputs       (id, project_id, provider, model, mode, jsonb output, created_at)
saved_references (id, project_id, jsonb reference)
export_history   (id, project_id, type, created_at)
api_keys         (user_id, provider, encrypted_key)                   ← only if you manage keys server-side
admin_settings   (key, jsonb value)                                   ← feature flags, pricing copy
```

## Environment variables (Vercel)
```
OPENAI_API_KEY=            # server-side AI proxy
ANTHROPIC_API_KEY=
GEMINI_API_KEY=
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY= # server functions only, never shipped to browser
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
POSTHOG_KEY=
```

## What needs API keys vs what doesn't
No keys needed: landing page, dashboard, built-in engine analysis, Manual Mode (copy prompt / paste response), multi-agent local simulation, exports, local project saving, brand settings, themes.
Keys needed: live single-model runs, Compare/Run-all, API-backed Agency Room.

## Pricing gates (suggested)
Free — offline engine + Manual Mode, 3 analyses/month. Pro $19/mo — unlimited, BYO keys, compare mode, Agency Room. Studio $79/mo — managed AI credits (your server keys), 5 seats, shared library, white-label brand settings + PDF export.
