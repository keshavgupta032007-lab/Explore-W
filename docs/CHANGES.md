Historical DBMS upgrade notes; superseded by PBE-III profile/routing/build changes in PBEIII-RUBRIC.md.

# Original vs updated files

- All 14 original HTML files retained. Each adds api.js before init.js; obsolete browser-storage copy updated, public guest bypass changed to registration, original hardcoded demo credentials removed. Static travel source script no longer loaded on pages.
- All original `css/` files unchanged; all original React styles unchanged. React component tree/mount IDs and Vite library build unchanged. BookingSummary text changed to explain demo payment.
- `javascript/login.js`, `signup.js`, `init.js`, `profile.js`: replace browser authentication with server requests and profile update. `script.js`: newsletter API, temporary search state. Legacy unused `results.js`, `my-trips.js`, `contact.js` retired to avoid alternative browser-only logic. `data.js` unchanged, retained as original seed source. `theme.js`, `nav.js` unchanged.
- `react/pages/`: existing six page components adapted to API data and mutations, loading/error feedback. Original filters, card components, booking validation and pricing utility remain. `react/utils/storage.js`: non-sensitive temporary search data only; selected service ID passes through query string. `react/utils/api.js` and `react/hooks/useCatalog.js` added.
- `react/data/packages.js` unchanged and retained as original seed source. Stable package slugs reused; other categories use category and original ordinal, e.g. flights-001.
- `backend/`: added Express routes, controllers, models, services, middleware, config, test suite, environment template and npm manifest. Backend lockfile must be generated at install because network resolution was unavailable.
- `database/`: schema, idempotent seed, function, procedures, triggers, views, grants, queries, ER and initialization script added. 16 tables including package_highlights, 58 service records and 40 highlight rows.
- `vite.dev.config.js`: proxy and login-first root route. Root npm manifest adds dev:full; original lockfile retained; `dev-full.mjs` launches both processes. Original compiled JS bundle removed because it contains old browser-only booking logic; `npm run build` or `npm run dev` regenerates it. Original compiled CSS remains.
- Original evaluation notes archived under docs/legacy, README replaced with full-stack setup. No actual account credentials, node_modules or .git included.
