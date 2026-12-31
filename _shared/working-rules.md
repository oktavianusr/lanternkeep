# How to work on this game

## With the owner
- They are a designer, not a developer: plain words, short replies, no jargon.
- They use only Claude, with nothing to install.
- Everything they see follows [style-guide.md](style-guide.md). Run its "Done when" list before showing it.
- When a look is in doubt, show options side by side and let them pick.
- No private pages (artifacts): the owner had them removed on 1 January 2027. The game is tested on one public link, https://oktavianusr.github.io/lanternkeep/game/, and it is the only one in `README.md`. Everything else is a picture or a page in `sheets/`, reachable from `README.md`.
- Monsters, towers, heroes, weapons and maps each have one page in `sheets/`. Add to that page; don't start a new one.
- End a hand-over with what was done, what was checked, and what only they can check.

## Technical
- Before changing code, follow the `karpathy-guidelines` skill. For 3D work, load the matching `threejs-*` skill.
- Any 3D web page uses the latest three.js, unless there is a clear reason not to; say why. Now 0.188.0, loaded from jsDelivr.
- Update the version in `game/index.html`, `hero/index.html`, `maps/index.html` and `package.json` together.
- Speed on the phone matters: few textures, no redraws per frame, merged pieces.
- Keep this game apart from the owner's other projects and their data.
