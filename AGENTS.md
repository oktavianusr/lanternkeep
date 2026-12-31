# Lanternkeep: start here

A 3D tower defense game for one player, played in the browser on a Galaxy Z Fold 6 (unfolded). Towers and waves in the spirit of Dungeon Defenders 2, a chibi hero in the spirit of Dragon Saga, all with our own art and names. Built with three.js, entirely through Claude.

## Where things live

| Place | What it holds |
|---|---|
| [CONTEXT.md](CONTEXT.md) | how one change is made |
| [plan.md](plan.md) | the build order, where it stands, and the plan for the next step |
| [_shared/game-design.md](_shared/game-design.md) | the agreed game: heroes, towers, loot, modes |
| [_shared/style-guide.md](_shared/style-guide.md) | the style of everything: colours, letters, cards, 3D pictures, words |
| [_shared/look.md](_shared/look.md) | the hero's agreed look, and what was tried and rejected |
| [_shared/working-rules.md](_shared/working-rules.md) | how to work with the owner, and the technical rules |
| [hero/](hero/CONTEXT.md) | the Drake Hunter, moving and attacking |
| [battle/](battle/CONTEXT.md) | the castle hall with three maps, waves and a minimap |
| [game/](game/CONTEXT.md) | the playable game, built step by step |
| [sheets/](sheets/CONTEXT.md) | the design sheets for the hero, the arena and the defenses, and early models of the other heroes |
| `sounds/test/` | the six test sounds and their listening page; the owner's picks are in [plan.md](plan.md) |
| `_tools/` | `check.sh` runs every check; `links.py` checks these notes |
| `.claude/skills/` | the skills this game uses; listed in [_shared/moving-accounts.md](_shared/moving-accounts.md) |

## Where to go

| Task | Read first |
|---|---|
| Any change | `_shared/working-rules.md`, then `CONTEXT.md` |
| Anything the owner will see: a page, sheet, menu, button, picture or 3D model | `_shared/style-guide.md` |
| The hero's look, moves or attacks | `_shared/look.md`, `hero/CONTEXT.md` |
| Maps, monsters, towers, camera | `_shared/game-design.md`, `battle/CONTEXT.md` |
| A new hero, weapon or costume | `_shared/look.md`, `sheets/CONTEXT.md` |
| Working from a new Claude account | `_shared/moving-accounts.md` |
| "What comes next?" | `plan.md` |
