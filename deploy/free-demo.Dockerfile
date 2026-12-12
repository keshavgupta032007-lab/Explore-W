# Free demo: real MySQL 8.4 plus Node 24 in a single ephemeral container.
FROM node:24-bullseye-slim AS backend
WORKDIR /app
COPY backend/package*.json ./
RUN npm ci --omit=dev
COPY backend/ ./

FROM mysql:8.4
COPY --from=backend /usr/local/bin/node /usr/local/bin/node
RUN node --version
WORKDIR /app/backend
COPY --from=backend --chown=mysql:mysql /app/ ./
COPY database/schema.sql /docker-entrypoint-initdb.d/01-schema.sql
COPY database/seed.sql /docker-entrypoint-initdb.d/02-seed.sql
COPY database/functions.sql /docker-entrypoint-initdb.d/03-functions.sql
COPY database/triggers.sql /docker-entrypoint-initdb.d/04-triggers.sql
COPY database/procedures.sql /docker-entrypoint-initdb.d/05-procedures.sql
COPY database/views.sql /docker-entrypoint-initdb.d/06-views.sql
COPY database/grants.sql /tmp/explore-grants.sql
RUN (echo "REVOKE ALL PRIVILEGES ON explore_w_db.* FROM 'explore_w_app'@'%';" && sed "s/@'127.0.0.1'/@'%'/g" /tmp/explore-grants.sql) > /docker-entrypoint-initdb.d/07-grants.sql && rm /tmp/explore-grants.sql
COPY deploy/free-demo.sh /usr/local/bin/free-demo.sh
RUN chmod 755 /usr/local/bin/free-demo.sh
EXPOSE 10000
ENTRYPOINT ["/bin/bash", "/usr/local/bin/free-demo.sh"]
