# battle: the castle hall with three maps

One job: show the fight, which plays by itself, on the Winding, Spiral and Two paths maps.

## Inputs
- Working: `index.html`, the whole page, edited by hand
- Reference (every run): `../_shared/game-design.md`

Do NOT load: `../hero/`, because the playable game in `../plan.md` joins them in its own folder.

## Process
1. Edit `index.html`. The hero here is an early simple model, not the Drake Hunter.
2. Run `node battle/tests/maps.js`.

## Outputs
- `index.html`
- The owner's private preview: https://claude.ai/artifact/RD2pYMWGEtUPnDA2HQgVJi

## Check
`maps.js` prints a wave line for each map with an empty error list. Then open the six pictures in `tests/shots/`: each road is clear and the lantern can be seen.
