#!/usr/bin/env bash
# Checks a running PromptBuilder container from outside, as a browser would see it.
# Usage: scripts/check-container.sh <base-url> <version> <commit> <production|staging>
# Example: scripts/check-container.sh http://192.168.1.101:8095 0.0.1 abc1234 production
set -uo pipefail
base=${1:?base URL}
version=${2:?version}
commit=${3:?seven-character commit}
env=${4:?production or staging}

failures=0
ok() { echo "ok    $1"; }
fail() {
  echo "FAIL  $1"
  failures=$((failures + 1))
}

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# fetch <path> <name>: saves the status code, headers and body for later checks.
fetch() {
  : >"$work/$2.body"
  : >"$work/$2.headers"
  curl -sS -o "$work/$2.body" -D "$work/$2.headers" -w '%{http_code}' "$base$1" >"$work/$2.status" ||
    echo 000 >"$work/$2.status"
}
status_is() {
  if [ "$(cat "$work/$1.status")" = "$2" ]; then ok "$3 returns $2"; else fail "$3 returns $2 (got $(cat "$work/$1.status"))"; fi
}
body_has() {
  if grep -qF -- "$2" "$work/$1.body"; then ok "$3"; else fail "$3"; fi
}
# header_has <name> <header> <expected text> <description>
header_has() {
  if grep -i "^$2:" "$work/$1.headers" | grep -qiF -- "$3"; then ok "$4"; else fail "$4"; fi
}
security_headers() {
  header_has "$1" Content-Security-Policy "default-src 'self'" "$2 has a Content-Security-Policy"
  header_has "$1" Content-Security-Policy "frame-ancestors 'none'" "$2 forbids framing in the CSP"
  header_has "$1" X-Content-Type-Options nosniff "$2 has X-Content-Type-Options"
  header_has "$1" X-Frame-Options DENY "$2 has X-Frame-Options"
  header_has "$1" Referrer-Policy strict-origin-when-cross-origin "$2 has Referrer-Policy"
  header_has "$1" Permissions-Policy 'camera=()' "$2 has Permissions-Policy"
  header_has "$1" Cross-Origin-Opener-Policy same-origin "$2 has Cross-Origin-Opener-Policy"
}

echo "Checking $base (expecting v$version, commit $commit, $env)"

fetch /health health
status_is health 200 /health
body_has health '"status":"ok"' '/health reports ok'
body_has health "\"version\":\"$version\"" "/health reports version $version"
body_has health "\"commit\":\"$commit\"" "/health reports commit $commit"
header_has health Content-Type application/json '/health is JSON'
header_has health Cache-Control no-store '/health is not cached'

fetch /config.json config
status_is config 200 /config.json
body_has config "{\"env\":\"$env\"}" "/config.json reports $env"
header_has config Content-Type application/json '/config.json is JSON'
header_has config Cache-Control no-store '/config.json is not cached'

fetch / home
status_is home 200 'the home page'
body_has home '<div id="root">' 'the home page has the app root'
header_has home Cache-Control no-cache 'the home page is revalidated on every visit'
security_headers home 'the home page'
if grep -i '^Server:' "$work/home.headers" | grep -q '[0-9]'; then
  fail 'the Server header hides the nginx version'
else
  ok 'the Server header hides the nginx version'
fi

fetch /teacher/y12/aqa-7517/3-5 deep
status_is deep 200 'a deep link'
body_has deep '<div id="root">' 'a deep link gets the app'

asset=$(grep -oE '/assets/[^"]+\.js' "$work/home.body" | head -n 1)
if [ -n "$asset" ]; then
  fetch "$asset" asset
  status_is asset 200 "$asset"
  header_has asset Cache-Control immutable 'built assets are cached for a year'
  security_headers asset 'a built asset'
else
  fail 'the home page links a built script'
fi

fetch /assets/missing.js missing
status_is missing 404 'a missing asset'

fetch /spike/launchers.html spike
status_is spike 200 'the launcher test page'
body_has spike 'Launcher test' 'the launcher test page is served, not the app'

fetch /robots.txt robots
status_is robots 200 /robots.txt

if [ "$failures" -gt 0 ]; then
  echo "$failures check(s) failed"
  exit 1
fi
echo 'All checks passed'
