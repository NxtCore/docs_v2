#!/usr/bin/env bash
# Runs one pipeline step for docs pages with cheap models.
#   ./run.sh write|check|translate|all <slug-or-group>...    e.g. ./run.sh all chat   or   ./run.sh write admin/budgets
# Env: JOBS (parallel, default 3), WRITE_MODEL (sonnet), CHECK_MODEL (haiku), TRANSLATE_MODEL (haiku), FORCE=1 redo existing output.
set -euo pipefail
cd "$(dirname "$0")/../.."
PLAN=.plan/oxidechat
APP=$(cd "$(jq -r .app_repo $PLAN/inventory.json)" && pwd)
STEP=$1; shift
mkdir -p $PLAN/reports $PLAN/logs

slugs() {
  for a in "$@"; do jq -r --arg a "$a" '.pages[] | select(.slug == $a or .group == $a or $a == "everything") | .slug' $PLAN/inventory.json; done
}

run_one() {
  local step=$1 slug=$2 model out
  case $step in
    write)     model=${WRITE_MODEL:-sonnet};    out=oxidechat/en/$slug.mdx ;;
    check)     model=${CHECK_MODEL:-haiku};     out=$PLAN/reports/$slug.md
               [ -f oxidechat/en/$slug.mdx ] || { echo "skip check $slug: not written"; return; } ;;
    translate) model=${TRANSLATE_MODEL:-haiku}; out=oxidechat/de/$slug.mdx
               [ -f $PLAN/reports/$slug.md ] || { echo "skip translate $slug: not checked"; return; } ;;
  esac
  if [ -f "$out" ] && [ -z "${FORCE:-}" ]; then echo "skip $step $slug: done"; return; fi
  { sed "s|APP_DIR|$APP|g; s|<slug>|$slug|g" $PLAN/prompts/$step.md
    jq --arg s "$slug" '.pages[] | select(.slug == $s)' $PLAN/inventory.json; } |
  claude -p --model "$model" --add-dir "$APP" \
    --allowedTools "Read" "Grep" "Glob" "Edit(./oxidechat/**)" "Edit(./$PLAN/reports/**)" \
    --disallowedTools "Bash" "WebFetch" "WebSearch" \
    > "$PLAN/logs/$step-${slug//\//_}.log" 2>&1 \
    && echo "$step $slug: $(tail -1 "$PLAN/logs/$step-${slug//\//_}.log")" \
    || echo "$step $slug: FAILED, see $PLAN/logs/$step-${slug//\//_}.log"
}
export -f run_one; export PLAN APP

steps=$STEP; [ "$STEP" = all ] && steps="write check translate"
for s in $steps; do
  slugs "$@" | xargs -P "${JOBS:-3}" -I{} bash -c "run_one $s {}"
done
node $PLAN/scripts/nav.mjs
node $PLAN/scripts/coverage.mjs || true
