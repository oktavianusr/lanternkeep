# game: the playable game

One job: the game the owner plays. Step 1, Part A: walk the Drake Hunter around the Winding map, turn, zoom, and hide what blocks the view.

## Inputs
- Working: `index.html` and `src/` (`hall.js`, `hero.js`, `main.js`, `merge.js`)
- Reference (every run): `../plan.md`

## Process
1. Edit the file in `src/`. `hero.js` and `hall.js` started as copies of `../hero/` and `../battle/`, so a change of look there does not arrive here by itself.
2. Run `sh _tools/check.sh`, then open the pictures in `tests/shots/`.
3. Republish all five files to the private page below.

## Outputs
- The owner's private game: https://claude.ai/artifact/PtBWmbzLjqGZmTb3q11pZj

## Check
`tests/walk.js` prints only `ok` lines. Smoothness on the Fold is judged by the owner, using the fps number in the top corner.
