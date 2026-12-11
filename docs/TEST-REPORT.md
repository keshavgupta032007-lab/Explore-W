# Test report — preparation environment

## Actually executed

| Check | Result | Evidence |
|---|---|---|
| JavaScript/JSX syntax | PASS | Babel parser from the uploaded original archive successfully parsed 55 JS/JSX/MJS source files. |
| Input validation, pricing, filters | PASS | `node --test backend/tests/unit.test.js`: 9 tests, 9 passed, 0 failed. |
| Original page filenames | PASS | All 14 original HTML filenames matched the archive. |
| Original CSS | PASS | Every file in css/ and react/styles/ byte-identical to original. |
| Data migration counts | PASS (static) | 58 service inserts and 40 package highlight inserts; source category counts 14/10/8/8/8/10. |
| Schema table count | PASS (static) | 16 CREATE TABLE statements. |
| Original Vite build | BLOCKED | Attempted using original ZIP's installed modules; Linux Rollup native optional package missing (original dependencies were installed on Windows). |
| Backend lockfile generation | BLOCKED | Offline npm lock generation failed with ENOTCACHED for bcryptjs; registry DNS was unavailable. Root original lockfile retained. |
| Backend startup and database health | NOT RUN | MySQL server and backend dependencies unavailable here. |
| MySQL SQL initialization and procedure execution | NOT RUN | No MySQL server here. |
| End-to-end browser/UI verification | NOT RUN | Requires installed frontend/backend and running MySQL. |

No claim is made that the project has passed a full-stack integration or visual test. Source code is provided for local testing. The old generated JS bundle was removed so the browser cannot accidentally run the obsolete LocalStorage logic. Running Vite rebuilds it.

## Run on Mac after setup

```sh
npm run build
npm --prefix backend test
npm run dev:full
# Another terminal:
curl http://localhost:5173/api/health
npm --prefix backend run test:integration
```

The integration test exercises DB health, unauthenticated access, registration, duplicate rejection, actual bcrypt hash verification, login, all categories, server-side booking pricing, My Trips isolation, cancellation, repeated cancellation inventory safety, rollback after duplicate booking ID, favorites across sessions, contact/newsletter submission, profile update, logout and CSRF rejection. It creates test records in the demo database. It has not been executed in this environment.

Manual browser checklist: register, login, logout; open all original pages; use search/filter/sort; book each service category with and without insurance; test six travellers and invalid dates; check demo availability and My Trips; cancel twice; verify favorites on Home and Packages; update profile; submit contact/newsletter; toggle theme; test mobile layout and original remote images. Check SQL results in Workbench. Confirm no account/booking data in LocalStorage.
