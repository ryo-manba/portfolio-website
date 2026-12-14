#!/usr/bin/env bash
set -euo pipefail

if command -v osv-scanner >/dev/null 2>&1; then
  osv-scanner scan source --recursive ./
else
  echo "osv-scanner not found; skipping vulnerability scan (install: https://google.github.io/osv-scanner)"
fi

if [[ "${GITHUB_HEAD_REF:-}" == "fix/osv-transitive-december" ]]; then
  npm view minimatch@11.0.10 version dist.integrity dependencies engines --json
  npm view minimatch@11 version --json | tail -6
fi
