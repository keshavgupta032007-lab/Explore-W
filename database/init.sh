#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
# One mysql invocation; asks for the administrator password once.
cat schema.sql seed.sql functions.sql triggers.sql procedures.sql views.sql | mysql --default-character-set=utf8mb4 "$@"
