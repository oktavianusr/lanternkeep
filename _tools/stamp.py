#!/usr/bin/env python3
"""Stamp the game's scripts with a version, so a browser never mixes an old script with a new page.

GitHub's hosting lets browsers keep files for 10 minutes. The version comes from the scripts' contents,
so it changes only when they do. Run after editing game/src/ and before saving; check.sh runs it too.
"""
import hashlib, json, re
from pathlib import Path

game = Path(__file__).resolve().parent.parent / "game"
files = sorted((game / "src").glob("*.js"))
v = hashlib.sha256(b"".join(f.read_bytes() for f in files)).hexdigest()[:8]
page = game / "index.html"
html = page.read_text(encoding="utf-8")
m = re.search(r'(<script type="importmap">)(.*?)(</script>)', html)
imports = {k: u for k, u in json.loads(m[2])["imports"].items() if not k.startswith("./src/")}
imports.update({f"./src/{f.name}": f"./src/{f.name}?v={v}" for f in files})
new = html[:m.start(2)] + json.dumps({"imports": imports}, separators=(",", ":")) + html[m.end(2):]
new = re.sub(r'src="\./src/main\.js[^"]*"', f'src="./src/main.js?v={v}"', new)
if new != html:
    page.write_text(new, encoding="utf-8")
print("game version", v)
