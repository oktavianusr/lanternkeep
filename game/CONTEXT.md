# game: the playable game

One job: the game the owner plays. Step 1: walk the Drake Hunter around the three maps, fight waves of monsters, and tap things for their numbers.

## Inputs
- Working: `index.html` and `src/` (`main.js` controls and loop, `hall.js`, `look.js` surfaces and models of the hall, `defense-models.js` the towers that change shape as they grow (the design sheets draw from it too), `hero.js`, `fight.js` waves, attacks and towers, `build.js` placing towers, `info.js` tap cards, `minimap.js`, `debug.js` speed panel, `effects.js`, `merge.js`)
- Reference (every run): `../plan.md`

## Process
1. Edit the file in `src/`. `hero.js` and `hall.js` started as copies of `../hero/` and `../battle/`, so a change of look there does not arrive here by itself.
2. Run `sh _tools/check.sh`, which also stamps the scripts with a new version (`_tools/stamp.py`) so phones never mix old and new files. Then open the pictures in `tests/shots/`.
3. Republish `index.html` and everything in `src/` to the private page below.

## Outputs
- The owner's public game, which updates from GitHub: https://oktavianusr.github.io/lanternkeep/game/
- The owner's private game: https://claude.ai/artifact/PtBWmbzLjqGZmTb3q11pZj

## Check
`tests/walk.js`, `tests/fight.js`, `tests/defenses.js` and `tests/maps.js` print no `FAIL` line. Smoothness on the Fold is judged by the owner, using the Debug panel.
