#!/bin/zsh
set -e
cd "${0:A:h}"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if [[ ! -f dist/index.html || index.html -nt dist/index.html || package-lock.json -nt dist/index.html || -n "$(find src public -type f -newer dist/index.html -print -quit)" ]]; then
  [[ -d node_modules ]] || npm ci
  npm run build
fi
exec node launch.mjs "$@"
