#!/bin/bash
# Intentionally no persistent disk; do not store real personal data.
set -Eeuo pipefail
: "${MYSQL_PASSWORD:?Missing MYSQL_PASSWORD}"
: "${MYSQL_ROOT_PASSWORD:?Missing MYSQL_ROOT_PASSWORD}"
: "${FRONTEND_URL:?Missing FRONTEND_URL}"
export DB_HOST=127.0.0.1 DB_PORT=3306 DB_USER=explore_w_app DB_NAME=explore_w_db
export DB_PASSWORD="$MYSQL_PASSWORD"
export API_ONLY=1 HOST=0.0.0.0 NODE_ENV=production
export PORT="${PORT:-10000}"
# Rotate JWT on every boot so a stale session cannot authenticate as a new
# account that gets the same numeric ID after ephemeral database reset.
export JWT_SECRET="$(node -e 'process.stdout.write(require("node:crypto").randomBytes(48).toString("hex"))')"
export MALLOC_ARENA_MAX=2
mysql_pid='' ; api_pid=''
cleanup() {
  trap - EXIT TERM INT
  if [[ -n "$api_pid" ]]; then kill -TERM "$api_pid" 2>/dev/null || gosu mysql /bin/bash -c 'kill -TERM "$1"' _ "$api_pid" 2>/dev/null || true; fi
  if [[ -n "$mysql_pid" ]]; then kill -TERM "$mysql_pid" 2>/dev/null || gosu mysql /bin/bash -c 'kill -TERM "$1"' _ "$mysql_pid" 2>/dev/null || true; fi
  wait 2>/dev/null || true
}
trap cleanup EXIT
trap 'exit 0' TERM INT
# Official MySQL startup imports SQL once, before enabling TCP connections.
docker-entrypoint.sh mysqld --bind-address=127.0.0.1 --mysqlx=OFF \
  --innodb-buffer-pool-size=32M --innodb-redo-log-capacity=64M \
  --max-connections=15 --performance-schema=OFF --skip-log-bin \
  --table-open-cache=128 --table-definition-cache=400 --thread-cache-size=2 \
  --temptable-max-ram=16M --tmp-table-size=8M --max-heap-table-size=8M \
  --log-bin-trust-function-creators=ON &
mysql_pid=$!
echo 'Waiting for demo MySQL initialization...'
ready=0
for ((i=0; i<120; i++)); do
  # gosu changes UID, so kill -0 can fail even while MySQL is running.
  if [[ ! -d /proc/$mysql_pid ]]; then echo 'MySQL stopped during startup'; exit 1; fi
  # A successful query verifies the app user, schema and TCP listener.
  if MYSQL_PWD="$MYSQL_PASSWORD" mysql --protocol=TCP --host=127.0.0.1 --port=3306 \
    --user=explore_w_app --connect-timeout=2 --batch --skip-column-names explore_w_db \
    -e 'SELECT COUNT(*) FROM services' >/dev/null 2>&1; then ready=1; break; fi
  sleep 2
done
[[ "$ready" == 1 ]] || { echo 'Demo database did not become ready'; exit 1; }
echo 'Demo database ready; starting API. Cloud data resets on restart.'
(
  unset MYSQL_ROOT_PASSWORD MYSQL_ROOT_HOST MYSQL_PASSWORD
  exec gosu mysql node --max-old-space-size=96 server.js
) &
api_pid=$!
# Terminate the container if either service stops unexpectedly.
wait -n "$mysql_pid" "$api_pid"
