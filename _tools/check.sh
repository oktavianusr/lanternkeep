#!/bin/sh
# Runs every check at once and prints each result. Pictures land in hero/tests/shots and game/tests/shots.
cd "$(dirname "$0")/.." || exit 1
[ -d node_modules/three ] || npm install --silent
python3 -I _tools/stamp.py
out=$(mktemp -d); pids=""; bad=0
for f in hero/tests/look.js hero/tests/alive.js hero/tests/face.js hero/tests/motion.js hero/tests/neck.js hero/tests/touch.js game/tests/walk.js game/tests/fight.js game/tests/defenses.js game/tests/monsters.js game/tests/maps.js game/tests/looks.js game/tests/sound.js; do
  n=$(echo "$f" | tr / _); node "$f" > "$out/$n" 2>&1 & pids="$pids $!:$n"
done
python3 -I _tools/links.py || bad=1
for x in $pids; do wait "${x%%:*}" || bad=1; echo "== ${x#*:}"; cat "$out/${x#*:}"; done
rm -r "$out"; exit $bad
