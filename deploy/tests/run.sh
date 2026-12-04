#!/bin/sh
# Builds a Debian 11 Apache container and runs deploy/tests/server-test.sh in it against the
# current build. Needs a build first: npm run build:release, and the feedback service in
# .output/feedback (deploy/README.md, Tests). Uses `docker`, or Docker
# Desktop's `docker.exe` from WSL. Usage: deploy/tests/run.sh
set -eu
cd "$(dirname "$0")/../.."

if [ ! -f .output/public/index.html ] || [ ! -f .output/apache-csp.conf ] || [ ! -f .output/feedback/src/main.mjs ]; then
    echo "run npm run build:release and build the feedback service first (deploy/README.md, Tests)" >&2
    exit 1
fi

# In WSL without Docker Desktop's integration, `docker` only prints an error: try each.
docker=
for candidate in docker docker.exe "/mnt/c/Program Files/Docker/Docker/resources/bin/docker.exe"; do
    if "$candidate" version >/dev/null 2>&1; then docker=$candidate; break; fi
done
[ -n "$docker" ] || { echo "no working docker found" >&2; exit 1; }

# The context goes through stdin as a tar, so this works from WSL with Windows' docker.exe.
tar -c --exclude=__pycache__ deploy .output/public .output/apache-csp.conf .output/feedback \
    | "$docker" build -q -t caissio-deploy-test -f deploy/tests/Dockerfile - >/dev/null
"$docker" run --rm caissio-deploy-test
