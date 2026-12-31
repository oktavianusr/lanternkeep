# game: the playable game

One job: the game the owner plays. Step 1: walk the Drake Hunter around the three maps, fight waves of monsters, and tap things for their numbers.

## Inputs
- Working: `index.html` and `src/` (`main.js` controls and loop, `hall.js`, `look.js` the painted look: surfaces and models of the hall, `look-old.js` the old flat look, `style.js` which of the two is on, `defense-models.js` the towers that change shape as they grow (the design sheets draw from it too), `monster-models.js` the six new monsters, light enough for the phone, `foe-moves.js` how they move and fight, `hero.js`, `fight.js` waves, attacks and towers, `build.js` placing towers, `info.js` tap cards, `minimap.js`, `debug.js` speed panel, `effects.js`, `sound.js` which sound plays, how loud and how often, `merge.js`) and `sounds/`
- Reference (every run): `../plan.md`

## Process
1. Edit the file in `src/`. `hero.js` started as a copy of `../hero/` and holds only what the game shows, so a change of look there does not arrive here by itself. A new tower or monster is built from `kit` in `look.js`, which gives it both looks. The map preview in `../maps/` uses `look.js`, `hero.js` and `merge.js` too.
2. Run `sh _tools/check.sh`, which also stamps the scripts with a new version (`_tools/stamp.py`) so phones never mix old and new files. Then open the pictures in `tests/shots/`.
3. After a change to a tower or monster, run `node sheets/source/render-game.js` and `node sheets/source/make-pages.js`.

## Outputs
- The owner's public game, which updates from GitHub: https://oktavianusr.github.io/lanternkeep/game/

## Check
`tests/walk.js`, `tests/fight.js`, `tests/defenses.js`, `tests/monsters.js`, `tests/maps.js`, `tests/looks.js` and `tests/sound.js` print no `FAIL` line. Smoothness on the Fold is judged by the owner, using the Debug panel, and so is how the sounds sound.
