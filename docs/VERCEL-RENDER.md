# Deploy Explore-W using Vercel and Render only
This is a new cloud demo database. Existing local data and the original 14 HTML pages are unchanged. No Railway service is needed. Do not send secrets in chat or commit them.

## Render
1. Go to https://dashboard.render.com/ and create a Blueprint from this repository (main branch, render.yaml). Review the monthly cost before approving: MySQL uses paid Starter compute with a 1 GB persistent disk; the API uses a Free web service. Both services share the Oregon private network. Free API may cold-start; upgrade only if desired.
2. At the FRONTEND_URL prompt, enter your actual Vercel production origin if known, or https://example.invalid temporarily. Do not enter a trailing slash. This placeholder prevents login until corrected.
3. Render generates passwords/JWT secret and links DB credentials privately. MySQL Docker initializes the existing schema, demo seed, functions, triggers, procedures, views and narrowed grants on first startup only. Do not delete the disk to fix an initialization error. Inspect DB logs first. Local records are not migrated.
4. Open the actual API web service URL plus /api/health. Expect {"status":"ok","database":"connected"}. MySQL has no public endpoint. Check MySQL logs and disk if health fails. Monitor memory on Starter and upgrade if required. Back up the database with logical dumps; do not treat disk snapshots as the only DB backup.

## Vercel
1. Import the same repo into https://vercel.com/new. Choose Other framework, root directory ./, Node 24.x.
2. Set RENDER_BACKEND_URL to the actual Render HTTPS origin (no path), e.g. https://your-service.onrender.com. Add for Production (and Preview if you want preview builds). Do not add database passwords to Vercel.
3. Deploy. vercel.ts builds the original React ES module chunks, copies only the four public directories, redirects / to login and forwards /api through a same-origin external rewrite. No SPA catch-all. Only production frontend origin is allowed for mutations.
4. In Render API service Environment, update FRONTEND_URL to the actual Vercel production HTTPS origin. Save/redeploy. Never disable CSRF or secure cookies to troubleshoot.
5. Verify /api/health via Vercel, then signup/login, search, favorite, booking, trip cancellation, profile and logout in the production browser. Check Set-Cookie is HttpOnly/Secure and same-origin API requests carry cookies and Origin. Do not run the local integration test against production. Free Render cold starts and Vercel proxy timeout may affect first requests; retry health before UI testing.

## Local use
Existing .env, local MySQL, npm run dev:full and npm run check are unchanged. API_ONLY is only set in Render. Pull latest main using git pull --ff-only origin main. The new cloud config has not been deployed or integration-tested on a live host yet.
