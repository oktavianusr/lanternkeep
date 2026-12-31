# three.js or Babylon.js

One job: keep the comparison with Babylon.js, for the day the question comes up again. Saved at the owner's request, 1 January 2027.

**Decision:** we stay with three.js. Babylon.js would mainly save time at the start of a new game. Ours already has its hero, hall, towers and monsters, so switching means redoing the 3D parts, and the look would not improve by itself.

**How sure this is:** checked on 1 January 2027. Our side comes from the game's files. Sizes, licences, community numbers and included features come from the official sites and download pages of three.js 0.188.0 and Babylon.js 9.40.0. The judgements ("more ready-made", "do we need it") are opinions. Loading and smoothness on the Fold were not tested.

## The differences

| | three.js (what we use) | Babylon.js |
|---|---|---|
| What it is | A drawing kit for 3D: you add the game parts yourself | A fuller game kit, with many game parts included |
| Loading on the phone | About 0.2 MB for the main files, compressed | About 2 MB for the complete version, compressed; it can be trimmed |
| Hits, falling and bumping | Added separately or written by us | Ready-made support, using an add-on called Havok |
| Menus and buttons | Normal web page elements | The same, plus its own kit for buttons inside the 3D scene |
| Characters moving | Plays and blends movements; we write the rest | Similar, with more ready-made controls |
| Finding problems | Has an inspector as an add-on; not tried in our game | An inspector, also an add-on |
| Look and quality | Depends on the art and lighting | The same: neither looks better by itself |
| Examples and help | Larger community: about 123,700 stars on GitHub | Smaller community: about 26,900 stars |
| Updates | Nearly every version has a list of things to adjust | Also publishes a list of changes that break older work |
| Who is behind it | An open community | An open community; started at Microsoft (from general knowledge, no official page found) |
| Cost | Free | Free |

## What Babylon.js includes that our game does not use

Nothing here blocks the game.

| Babylon.js includes | What our game has now | Do we need it? |
|---|---|---|
| Glow and screen effects | No screen-wide effects | Maybe: the lantern, flames and legendary gear. It may slow the Fold |
| Sound tools, louder when closer | No sound in the game yet; six test sounds, three picked | Yes, already planned in step 1, part C. three.js can do this too |
| A spark, smoke and fire maker with an editor | Our own handmade effects | Maybe later, if we want many more effects |
| Realistic physics: tumbling, bouncing | Our own simple movement and jump | Not now. Only for things like debris |
| Monsters finding their own way | No ready-made pathfinding tool | Not now. Only if players can block the road with towers |
| Crowd tools that draw many copies cheaply | Pieces are joined together; the crowd method is not used | Maybe, if big waves feel slow. three.js has this too |
| An inspector for finding problems | Our own small Debug panel | No. three.js has one too |
| Buttons inside the 3D scene | Buttons sit on top of the game | No |

## Idea to try, not agreed yet

After step 1 is finished, a small glow test in three.js, judged by the owner on the Fold for looks and smoothness. The build order stays in [plan.md](../plan.md).
