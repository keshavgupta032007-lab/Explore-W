FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --include=dev; else npm install --include=dev; fi
COPY vite.config.js ./
COPY react ./react
RUN npm run build

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi
COPY backend ./backend
COPY html ./html
COPY css ./css
COPY javascript ./javascript
COPY --from=build /app/react-dist ./react-dist
ENV NODE_ENV=production HOST=0.0.0.0 PORT=5001
EXPOSE 5001
USER node
CMD ["node","backend/server.js"]
