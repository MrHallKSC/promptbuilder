#!/usr/bin/env bash
# Waits for a container's Docker health check to pass.
# Usage: scripts/wait-healthy.sh <container-name>
set -euo pipefail
name=${1:?container name}
state=starting
for _ in $(seq 1 30); do
  state=$(docker inspect -f '{{.State.Health.Status}}' "$name")
  echo "$name health: $state"
  [ "$state" = healthy ] && exit 0
  [ "$state" = unhealthy ] && break
  sleep 2
done
echo "::error::$name did not become healthy (last state: $state)"
docker logs "$name" || true
exit 1
