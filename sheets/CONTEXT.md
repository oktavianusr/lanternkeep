# sheets: everything to look at, by category

One job: one page for each kind of thing, and the pictures the owner chose from.

| Page | Holds |
|---|---|
| [monsters.md](monsters.md) | every monster, in the game or waiting |
| [towers.md](towers.md) | every tower and trap, with levels, prices and teams |
| [heroes.md](heroes.md) | the Drake Hunter and the heroes that wait |
| [weapons.md](weapons.md) | crossbows and gear by rarity |
| [maps.md](maps.md) | the three maps in the game and the four proposed ones |
| [other.md](other.md) | menus, old and new graphics, sounds |

The numbered sheets behind them, in a folder per page:

| Sheet | Shows | Picked |
|---|---|---|
| [1](heroes/1-hero-looks.jpg) | four hero looks | D, Drake Hunter |
| [2](weapons/2-crossbows.jpg) | six crossbows | 1, Wyrm Maw |
| [3](weapons/3-rarity.jpg) | gear by rarity | |
| [4](heroes/4-poses-and-size.jpg) | poses, and the hero's size in the game | |
| [5](heroes/5-drake-hunter.jpg) | the Drake Hunter as built now | |
| [6](heroes/6-face-options.jpg) | six faces | 1, Classic chibi |
| [7](maps/7-arena-maps.jpg) | the arena as built: three maps, battle view and from above | all three |
| [8](maps/8-map-drawing.jpg) | the drawing the maps were built from | |
| [9](other/9-sample-screens.jpg) | first sample screens: battle, build, wave cleared. Outdoors, later moved into a castle hall | |
| [10](towers/10-defenses.jpg) | nine new defenses at a glance, and the money rules | yes, 1 January 2027 |
| [11](towers/11-tar-pot-boar-gate.jpg) | Tar Pot and Boar Gate: skill, prices, upgrades, how to use | yes, 1 January 2027 |
| [12](towers/12-storm-bell-mimic-chest.jpg) | Storm Bell and Mimic Chest | yes, 1 January 2027 |
| [13](towers/13-dragon-bellows-ember-lens.jpg) | Dragon Bellows and Ember Lens | yes, 1 January 2027 |
| [14](towers/14-war-drum-moth-roost.jpg) | War Drum and Moth Roost | yes, 1 January 2027 |
| [15](towers/15-defense-combos-and-prices.jpg) | combos, starting teams, prices, level 3 choices for today's towers | waiting |
| [16](other/16-new-look.jpg) | the new look of the hall, towers and monsters, before and after | yes, 1 January 2027 |
| [17](monsters/17-monsters.jpg) | fourteen proposed monsters in the painted look: Bramble Hound, Shield Beetle, Thistle Slinger, Candle Priest, Puffcap, Jam Blob, Cellar Troll, Web Weaver; flying: Soot Bats, Ember Wisp, Hush Owl, Stone Gargoyle; mini bosses: Bell Ogre, Old Wyvern. Words and numbers in `source/monsters.js`; redraw with `node sheets/source/render-monsters.js` | in the game, 1 January 2027: Bramble Hound, Shield Beetle, Thistle Slinger, Candle Priest, Soot Bats, Ember Wisp; the other eight are waiting |
| [18](towers/18-clockwork-knight.jpg) | Clockwork Knight, the ninth defense | yes, 1 January 2027 |
| [19](other/19-menu-look.jpg) | the game's menu and info card in the wiki's look, before (left) and after (right) | yes, 1 January 2027; in the game |
| [20](towers/20-painted-defenses.jpg) | every level of the nine defenses, flat (before) and painted (after) | painted, to try, 1 January 2027; the flat ones stay as a reference |

## Inputs
- Reference (every run): `source/hero3d.js`, early 3D models of all four heroes and six crossbows, for later heroes
- For sheets 10 to 15 and 18: `source/defenses.js` holds every number and word, `source/defenses-painted3d.js` the 3D models (Tar Pot, Storm Bell and Boar Gate come from `../game/src/defense-models.js`), `source/defenses.html` the page.
- The flat look, reference only: `source/defenses3d.js`, its pictures in `source/img/flat/`

## Process
1. Run `node sheets/source/render3d.js look` to redraw the four early heroes.
2. After a change to a defense, run `node sheets/source/defenses-test.js` (prices), then `node sheets/source/render-defenses.js` (sheets 10 to 15, 18 and 20), then `node sheets/source/make-pages.js`.
3. After a change to a tower or monster in the game, run `node sheets/source/render-game.js`, then `node sheets/source/make-pages.js`. After a change to a map, run `node sheets/source/render-maps.js`. Both pages `make-pages.js` writes, `monsters.md` and `towers.md`, are never edited by hand.
4. For a new sheet, add the picture to its category's folder, show it on that category's page, and add a row above.

## Outputs
- the six category pages, and numbered `.jpg` sheets in the category folders

## Check
The owner picks from the sheet. Write the pick in the table and in `../_shared/look.md`.
