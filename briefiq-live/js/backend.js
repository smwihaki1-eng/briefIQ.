/* ============================================================
   BriefIQ — backend bridge (optional).
   The site is fully functional with ENABLED=false: offline engine,
   local sessions, localStorage waitlist — exactly as before.
   Flip ENABLED to true after deploying the Netlify functions and
   filling in your Supabase project values (docs/BACKEND-SETUP.md).
   Plan/role from /api/me is the SOURCE OF TRUTH when enabled —
   anything in localStorage is only a display cache.
   ============================================================ */
(function () {
  "use strict";

  const CONFIG = {
    ENABLED: false,                       // ← flip when the backend is live
    SUPABASE_URL: "",                     // https://<ref>.supabase.co
    SUPABASE_ANON_KEY: ""                 // anon public key (safe for client)
  };

  const B = {
    enabled: () => CONFIG.ENABLED && !!CONFIG.SUPABASE_URL,
    config: CONFIG,

    /* Supabase access token of the signed-in user (set by auth flow). */
    token() { try { return sessionStorage.getItem("briefiq_sb_token") || null; } catch (e) { return null; } },
    setToken(t) { try { t ? sessionStorage.setItem("briefiq_sb_token", t) : sessionStorage.removeItem("briefiq_sb_token"); } catch (e) {} },

    async api(path, opts = {}) {
      const headers = Object.assign({ "content-type": "application/json" }, opts.headers || {});
      const t = this.token();
      if (t) headers.authorization = "Bearer " + t;
      const res = await fetch(path, { method: opts.method || "GET", headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
      const data = await res.json().catch(() => ({}));
      return { status: res.status, ok: res.ok, data };
    },

    /* Server-verified plan/role. Falls back to null when offline/disabled —
       callers must treat null as "use local mode", never as "paid". */
    async me() {
      if (!this.enabled() || !this.token()) return null;
      const r = await this.api("/api/me");
      if (!r.ok) return null;
      try { localStorage.setItem("briefiq_plan_cache", JSON.stringify({ plan: r.data.plan, role: r.data.role, at: Date.now() })); } catch (e) {}
      return r.data;
    },

    /* True when the platform-key AI proxy should be attempted:
       backend live + signed in. The proxy itself re-verifies the plan. */
    aiProxy() { return this.enabled() && !!this.token(); },

    async joinWaitlist(email, plan) {
      if (!this.enabled()) return { ok: false, offline: true };
      const r = await this.api("/api/waitlist", { method: "POST", body: { email, plan, at: new Date().toISOString() } });
      return { ok: r.ok, error: r.data && r.data.error };
    }
  };

  window.BriefIQBackend = B;
})();
