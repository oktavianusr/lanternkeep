# Lanternkeep: start here

A 3D tower defense game for one player, played in the browser on a Galaxy Z Fold 6 (unfolded). Towers and waves in the spirit of Dungeon Defenders 2, a chibi hero in the spirit of Dragon Saga, all with our own art and names. Built with three.js, entirely through Claude.

## Where things live

| Place | What it holds |
|---|---|
| [CONTEXT.md](CONTEXT.md) | how one change is made, and where the build stands |
| [_shared/game-design.md](_shared/game-design.md) | the agreed game: heroes, towers, loot, modes |
| [_shared/look.md](_shared/look.md) | the agreed look, and what was tried and rejected |
| [_shared/working-rules.md](_shared/working-rules.md) | how to work with the owner, and the technical rules |
| [hero/](hero/CONTEXT.md) | the Drake Hunter, moving and attacking |
| [battle/](battle/CONTEXT.md) | the castle hall with three maps, waves and a minimap |
| [sheets/](sheets/CONTEXT.md) | the six design sheets, and early models of the other heroes |
| `_tools/` | `check.sh` runs every check; `links.py` checks these notes |
| `.claude/skills/` | seven three.js guides (MIT, from cloudai-x/threejs-skills) |

## Where to go

| Task | Read first |
|---|---|
| Any change | `_shared/working-rules.md`, then `CONTEXT.md` |
| The hero's look, moves or attacks | `_shared/look.md`, `hero/CONTEXT.md` |
| Maps, monsters, towers, camera | `_shared/game-design.md`, `battle/CONTEXT.md` |
| A new hero, weapon or costume | `_shared/look.md`, `sheets/CONTEXT.md` |
| "What comes next?" | the build order in `CONTEXT.md` |
