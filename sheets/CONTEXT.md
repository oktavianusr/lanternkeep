# sheets: the design sheets

One job: keep the pictures the owner chose from.

| Sheet | Shows | Picked |
|---|---|---|
| [1](1-hero-looks.jpg) | four hero looks | D, Drake Hunter |
| [2](2-crossbows.jpg) | six crossbows | 1, Wyrm Maw |
| [3](3-rarity.jpg) | gear by rarity | |
| [4](4-poses-and-size.jpg) | poses, and the hero's size in the game | |
| [5](5-drake-hunter.jpg) | the Drake Hunter as built now | |
| [6](6-face-options.jpg) | six faces | 1, Classic chibi |
| [7](7-arena-maps.jpg) | the arena as built: three maps, battle view and from above | all three |
| [8](8-map-drawing.jpg) | the drawing the maps were built from | |
| [9](9-sample-screens.jpg) | first sample screens: battle, build, wave cleared. Outdoors, later moved into a castle hall | |
| [10](10-defenses.jpg) | nine new defenses at a glance, and the money rules | yes, 1 January 2027 |
| [11](11-tar-pot-boar-gate.jpg) | Tar Pot and Boar Gate: skill, prices, upgrades, how to use | yes, 1 January 2027 |
| [12](12-storm-bell-mimic-chest.jpg) | Storm Bell and Mimic Chest | yes, 1 January 2027 |
| [13](13-dragon-bellows-ember-lens.jpg) | Dragon Bellows and Ember Lens | yes, 1 January 2027 |
| [14](14-war-drum-moth-roost.jpg) | War Drum and Moth Roost | yes, 1 January 2027 |
| [15](15-defense-combos-and-prices.jpg) | combos, starting teams, prices, level 3 choices for today's towers | waiting |
| [16](16-new-look.jpg) | the new look of the hall, towers and monsters, before and after | yes, 1 January 2027 |
| [17](17-monsters.jpg) | fourteen proposed monsters in the painted look: Bramble Hound, Shield Beetle, Thistle Slinger, Candle Priest, Puffcap, Jam Blob, Cellar Troll, Web Weaver; flying: Soot Bats, Ember Wisp, Hush Owl, Stone Gargoyle; mini bosses: Bell Ogre, Old Wyvern. Words and numbers in `source/monsters.js`; redraw with `node sheets/source/render-monsters.js` | first into the game, 1 January 2027: Bramble Hound, Shield Beetle, Thistle Slinger, Candle Priest, Soot Bats, Ember Wisp; the other eight are waiting |
| [18](18-clockwork-knight.jpg) | Clockwork Knight, the ninth defense | yes, 1 January 2027 |
| [19](19-menu-look.jpg) | the game's menu and info card in the wiki's look, before (left) and after (right) | yes to the idea, 1 January 2027; ready in `source/menu-look.py`, waits until no other session edits the game |
| [20](20-painted-defenses.jpg) | every level of the nine defenses, flat (before) and painted (after) | painted, to try, 1 January 2027; the flat ones stay as a reference |

The owner's private page: live arena https://claude.ai/artifact/RD2pYMWGEtUPnDA2HQgVJi

The owner's private page for sheets 10 to 15 and 18: https://claude.ai/artifact/9iEu5D1HBZeycSsEkX6Hb1

## Inputs
- Reference (every run): `source/hero3d.js`, early 3D models of all four heroes and six crossbows, for later heroes
- For sheets 10 to 15 and 18: `source/defenses.js` holds every number and word, `source/defenses-painted3d.js` the 3D models (built from the pieces of `../game/src/look.js`), `source/defenses.html` the page.
- The flat look, reference only: `source/defenses3d.js`, its pictures in `source/img/flat/`

## Process
1. Run `node sheets/source/render3d.js look` to redraw the four early heroes.
2. After a change to a defense, run `node sheets/source/defenses-test.js` (prices), then `node sheets/source/render-defenses.js` (sheets 10 to 15, 18 and 20), and republish the defenses page.
3. For a new sheet, add the picture here and a row above.

## Outputs
- numbered `.jpg` sheets in this folder

## Check
The owner picks from the sheet. Write the pick in the table and in `../_shared/look.md`.
