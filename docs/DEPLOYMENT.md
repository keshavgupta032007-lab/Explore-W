# Production deployment
The app is prepared for same-origin deployment, not yet deployed. Keep the existing MySQL schema and provision a MySQL 8.0.16+ instance accessible to your server. Initialize and grant least privilege using README.md. Do not expose database port publicly.

## Node host
1. Install Node 24 or compatible version and run `npm install --include=dev`, `npm --prefix backend install`, `npm run test`, `npm run build`, `npm --prefix backend test`.
2. Set runtime environment: `NODE_ENV=production`, `PORT=5001`, `HOST=127.0.0.1` (or 0.0.0.0 for a managed container), `FRONTEND_URL=https://YOUR_REAL_DOMAIN` (exact origin, no trailing slash), DB_HOST/DB_PORT/DB_USER/DB_PASSWORD/DB_NAME, and a random JWT_SECRET of at least 32 characters. Keep secrets in the hosting provider, not GitHub.
3. Start `npm run start:production`. Use an HTTPS reverse proxy that forwards all paths to the Node server. Secure cookies require HTTPS. Express serves /html, /css, /javascript, /react-dist and /api only. Root redirects to login.
4. Check https://YOUR_REAL_DOMAIN/api/health, register/login, booking, trip details, profile, logout. Verify unknown paths, cookie security and audit. Do not run integration tests against production.

Local production-serving rehearsal with the existing demo DB (stop other servers first):
```sh
npm run build
SERVE_STATIC=1 NODE_ENV=development FRONTEND_URL=http://localhost:5001 npm run start:production
```
Open http://localhost:5001. This is a local HTTP rehearsal only, not a secure production deployment.

## Container alternative
`docker build -t explore-w .` builds the frontend and packages public assets with Express. Supply secrets and DB connection as runtime variables, set `FRONTEND_URL` to the real HTTPS origin, and run behind a TLS proxy. Dockerfile does not embed credentials or MySQL data. Use a database host accessible from the container (127.0.0.1 inside the container is not your Mac). Docker build and deployment not executed here.
