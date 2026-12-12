# Explore-W: free demo on Vercel + Render

No paid services, no Railway, no disk. Render Free runs MySQL 8.4 and Node/Express in one Docker web service. MySQL binds to 127.0.0.1 and is not public. The original 14 HTML pages, React features, schema, SQL functions, triggers, stored procedures, views, and seed data remain intact. Local .env and database are unchanged.

**Important: this is a college demo, not production storage.** The Render filesystem is ephemeral: newly created accounts, bookings and other data disappear on sleep/restart/redeploy. Use fictitious data only. Original seed data is initialized again and login signing keys rotate on boot to invalidate stale cookies. Free service may sleep after 15 minutes and is resource/usage limited. The Docker memory budget and runtime still require actual deployment verification.

## Render
1. Use the existing Explore-W Blueprint from GitHub main, render.yaml. Review the plan: exactly one Free Docker web service; no disk or paid service. Do not accept any paid upgrade.
2. At FRONTEND_URL, enter the actual Vercel production HTTPS origin (no trailing slash). If not yet known, explicitly choose a temporary placeholder such as https://example.invalid, then change it on the service Environment page once Vercel is deployed. Until then login/signup will be blocked by origin checks.
3. Render generates the two MySQL passwords. The entrypoint imports schema, demo seed, functions, triggers, procedures, views and least-privilege grants. It waits for MySQL before starting Express.
4. Verify the actual Render URL + /api/health returns {"status":"ok","database":"connected"}. If build fails, inspect logs; do not upgrade to paid without approval. If it runs out of memory the free co-location experiment may not be viable.

## Vercel
1. Import the same repo into https://vercel.com/new. Choose Other framework, root directory ./ and Node 24.x. Add RENDER_BACKEND_URL as the actual Render HTTPS origin (no path) for Production, and Preview if desired.
2. Deploy. vercel.ts builds and copies HTML/CSS/JS and React chunks and forwards /api via a same-origin external rewrite. No DB secrets in Vercel.
3. Set FRONTEND_URL on Render to the actual Vercel production HTTPS origin. Redeploy (this resets demo data). Do not disable CSRF or secure cookies.
4. Verify /api/health via Vercel then signup, login, search, booking, My Trips, cancel, profile and logout. Use demo credentials and no real personal info. Cold starts can take time.

## Local
git pull --ff-only origin main; npm run dev:full still uses your existing local MySQL configuration. The free-demo Dockerfile is separate from the regular local/production Dockerfile.
