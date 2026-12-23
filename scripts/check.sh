#!/usr/bin/env bash
# Checks that must pass before a push. Run from anywhere: `bash scripts/check.sh`.
#
# Used by the Stop hook in cloud sessions (.claude/hooks/on-stop.sh) and by CI
# (job "check" in .github/workflows/CI.yml). Works on Ubuntu and in Git Bash from
# a fresh clone. It needs no secrets, no services and no browser.
#
# Left out on purpose:
# - `next build` and Playwright: slow or need a download. CI runs them.
# - `check:i18n`: it fails on unused boilerplate keys in src/locales/en.json,
#   which no page reads. CI still reports it in its own job.
set -uo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.." || exit 1

# CI=true also keeps `npm ci` from touching this machine's git hooks.
export CI="${CI:-true}"
export NEXT_TELEMETRY_DISABLED=1
export NEXT_PUBLIC_SENTRY_DISABLED=true

# src/libs/Env.ts refuses to load without a DATABASE_URL. Nothing here opens a
# connection, so it gets an address that leads nowhere. A real environment
# variable wins over `.env`, so Next never sees the owner's database either.
no_database=postgresql://unused:unused@localhost:1/unused
unset DATABASE_URL

# Claude's cloud machines start with Node 22 and keep 24, which this repo asks
# for, here.
[ -d /opt/node24/bin ] && export PATH="/opt/node24/bin:$PATH"

if ! node -e 'process.exit(process.versions.node.split(".")[0] >= 22 ? 0 : 1)' 2>/dev/null; then
  echo "Node 22 or newer is required (24 recommended). Found: $(node -v 2>/dev/null || echo none)"
  exit 1
fi

logs="$(mktemp -d)"
trap 'rm -rf "$logs"' EXIT

installed=node_modules/.package-lock.json
if [ ! -f "$installed" ] || [ package-lock.json -nt "$installed" ]; then
  echo "Installing dependencies..."
  if ! npm ci --no-audit --no-fund --loglevel=error >"$logs/install" 2>&1; then
    tail -n 40 "$logs/install"
    echo "Failed: npm ci (no check could run)"
    exit 1
  fi
fi

route-types() { DATABASE_URL="$no_database" npx --no-install next typegen; }
lint() { npm run --silent lint; }
typecheck() { npm run --silent check:types; }
# Without DATABASE_URL, like the pre-commit hook: with it, knip can load
# next.config.ts and then rejects an `ignore` entry the hook needs.
unused-code() { npm run --silent check:deps; }
tests() { DATABASE_URL="$no_database" npm test; }

failed=()
# Runs the named checks at the same time and reports each one.
run() {
  local pids=() names=("$@") i
  for i in "${!names[@]}"; do
    "${names[$i]}" >"$logs/${names[$i]}" 2>&1 </dev/null &
    pids+=("$!")
  done
  for i in "${!names[@]}"; do
    if wait "${pids[$i]}"; then
      echo "PASS  ${names[$i]}"
    else
      echo "FAIL  ${names[$i]}"
      failed+=("${names[$i]}")
    fi
  done
}

# The order matters. The route types are generated and git-ignored, so `tsc`
# fails without them; and `next dev`, which tests may start, writes its own
# version of those types, one that `tsc` rejects.
run route-types
run lint typecheck unused-code
run tests

if [ "${#failed[@]}" -eq 0 ]; then
  echo "All checks passed."
  exit 0
fi

# Only the failures are printed, and the list comes last: the Stop hook shows
# Claude the end of this output.
for name in "${failed[@]}"; do
  echo
  echo "--- $name"
  tail -n 60 "$logs/$name"
done
echo
echo "Failed checks:"
printf '  - %s\n' "${failed[@]}"
exit 1
