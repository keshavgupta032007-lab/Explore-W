# Explore-W — PBE-III updated edition

## Existing Mac setup (recommended)
You already have a working MySQL database and a local backend .env. Do not import the SQL again or reset your database. Stop the old dev server (Ctrl+C in its terminal). Extract this archive into a NEW folder, separate from your existing working project. Copy the old `backend/.env` into the new project's `backend/` folder using Finder (Cmd+Shift+. reveals hidden files), or `cp` with the actual paths. Keep the secret private. The old local `html/my-trips.html` edit was not supplied in the uploaded ZIP; review your diff if you need to carry it forward.

Open the new `Explore-W-PBEIII` folder in VS Code and run from its root:

```sh
npm install
npm --prefix backend install
npm audit
npm --prefix backend audit
npm run test
npm run build
npm --prefix backend test
npm run dev:full
```

If npm reports vulnerabilities, inspect the affected package and compatible update; do not blindly force upgrades. The audit of your previous local version reported zero, but this archive has not been freshly resolved/audited. Install generates both lockfiles. If a port is occupied, identify its process using `lsof -nP -iTCP:5001 -sTCP:LISTEN` or port 5173, then stop only the old Explore-W server. Do not start two instances.

Open http://localhost:5173. Use your existing login. In a separate terminal:

```sh
curl http://localhost:5173/api/health
npm --prefix backend run test:integration
```

The integration test creates demo test records. Do not run against a production DB. For a fresh database, see README.md sections 1–3 instead.

## Demonstration
- Home → packages → search, filters, save a favorite → reload and check persistence.
- Select any service → booking.html#/booking/<service-id>. Legacy query links also work.
- Save a demo booking → My Trips → View booking details. The route changes to my-trips.html#/trip/<booking-id>. Back works without a fresh HTML navigation. Cancel the booking from the list.
- Profile → edit name, email or phone, validate fields, save, refresh; test narrow/mobile layout and dark mode.
- Show test output, chunk files in react-dist/chunks, API calls and MySQL records.

## GitHub
Keep the old working copy and its Git history. After verification, copy changed files into the existing full-stack-dbms branch, excluding `.env`, `node_modules`, and `.git`. Commit the generated frontend and backend lockfiles. If old `react-dist` is tracked, use `git rm -r --cached --ignore-unmatch react-dist` (keeps local output, stops tracking generated files). Review `git diff` before staging. CI is supplied but will only execute once you push. Do not claim deployment or commit history until you actually perform them.

Read `docs/PBEIII-RUBRIC.md`, `docs/TEST-REPORT.md`, `docs/DEPLOYMENT.md` and `docs/VIVA.md`. University requires significant personal contribution and individual explanation; review and customize the work yourself, record genuine contributions and do not submit unchanged AI-generated work as your own.
