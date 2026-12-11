#!/usr/bin/env bash
# Run from the repo root: bash test/run.sh
cd "$(dirname "$0")/.." || exit 1
actual=$(node test/orders.js site/index.html test/orders.json | node -e '
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
for (const l of lines) { const o = JSON.parse(l); console.log(o.label + " " + (o.passed ? "PASSED" : "REFUSED")); }')
total=0; ok=0
while read -r label want; do
  total=$((total + 1))
  got=$(printf '%s\n' "$actual" | awk -v l="$label" '$1 == l { print $2 }')
  if [ "$got" = "$want" ]; then
    ok=$((ok + 1)); echo "ok    $label $got"
  else
    echo "FAIL  $label expected $want, got ${got:-nothing}"
  fi
done < test/expected.txt
echo "$ok / $total match"
[ "$ok" -eq "$total" ]
