# The agreed look

Bright chibi 3D with dark outlines and painted detail, in the spirit of Dragon Saga. Never copy its characters, names or art.

Colours, letters, cards and 3D style for everything: [style-guide.md](style-guide.md).

## The hall, towers and monsters
Picked by the owner on 1 January 2027 from [sheet 16](../sheets/other/16-new-look.jpg): the scene is as detailed as the hero.
- **Two looks, one switch** (the owner, 1 January 2027): the owner prefers the old look, so the game starts with it, and the menu switches to the painted one. Everything new must work in both.
- Painted wood, cracked stone and worn metal with soft shading; never one flat colour per object.
- The same thin outline as the hero, calm colours, gold trim, and horns, claws and our dragon crest as the repeating shapes.
- The painted look is in `game/src/look.js`, the old one in `game/src/look-old.js`. A new tower or monster is built from its pieces (`put`, `horn`, `block`, `plinth`).

## The first hero: Drake Hunter
- Horned hood, purple and gold robe, back wings (four designs, or none).
- **Face:** "Classic chibi", option 1 on sheet 6: big tall eyes, no nose, tiny smile, round chin. The head turns from the neck.
- **Weapon:** one "Wyrm Maw" crossbow, design 1 on sheet 2, with the left hand on a side handle.
- **Legendary gear:** black dragon flames on the crossbow and the cape, and richer attack effects. Common gear has no flames.
- **Alive when idle:** blinks, glances, smiles, shifts weight, checks the crossbow, stretches.

## Rejected by the owner
- Realistic faces, a V-shaped chin, a face without a mouth.
- Two stacked crossbows.
- A plain round glow on weapons.
- Fast wing flapping.
- Hands or arms cutting through the robe.
