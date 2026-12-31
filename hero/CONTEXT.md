# hero: the Drake Hunter, moving and attacking

One job: show the hero with gear tiers, wings, idle life and attacks.

## Inputs
- Working: `index.html`, the whole page, edited by hand
- Reference (every run): `../_shared/look.md`

Do NOT load: `../battle/`, or the whole page at once. Search for the part you need.

## Process
1. Find the part in `index.html`: `makeFace` (face drawings), `HEAD` (head shape), `poseHead` (neck), `poseArms`, `MOVES` and `REST` (attack poses), `animate` (idle and running).
2. Edit it. The tests drive the page through `window.lk`, so keep those names.
3. Run `sh _tools/check.sh`. If the look changed, also run `node hero/tests/sheet.js`, which makes a new sheet 5 as `tests/shots/style.png`.

## Outputs
- `index.html`
- The owner's private preview: https://claude.ai/artifact/EfZkaDeHDLp9jQrRjYVx59

## Check
`sh _tools/check.sh` prints `ok` for each hero test with no errors, and arm clearance stays above 0. Then open the pictures in `tests/shots/` and look at them.
