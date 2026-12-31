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

The owner's private pages: hero sheets 1 to 6 https://claude.ai/artifact/EVJcUqSyuh4d7nqB93yZc6, sample screens (9) https://claude.ai/artifact/Q1N9YeHpw89whRJzj2bXXW, live arena https://claude.ai/artifact/CHaFp9KRD1saDHgr334NGR

## Inputs
- Reference (every run): `source/hero3d.js`, early 3D models of all four heroes and six crossbows, for later heroes

## Process
1. Run `node sheets/source/render3d.js look` to redraw the four early heroes.
2. For a new sheet, add the picture here and a row above.

## Outputs
- numbered `.jpg` sheets in this folder

## Check
The owner picks from the sheet. Write the pick in the table and in `../_shared/look.md`.
