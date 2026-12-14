#!/usr/bin/env bash
set -euo pipefail

if command -v osv-scanner >/dev/null 2>&1; then
  osv-scanner scan source --recursive ./
else
  echo "osv-scanner not found; skipping vulnerability scan (install: https://google.github.io/osv-scanner)"
fi

if [[ "${GITHUB_HEAD_REF:-}" == "fix/osv-transitive-december" ]]; then
  for spec in glob@14.0.6 minimatch@11.0.8 ws@7.5.14 ws@8.23.1; do
    npm view "$spec" version dist.integrity dependencies engines peerDependencies --json
  done
fi
