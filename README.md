# Lanternkeep

A 3D tower defense game that runs in the browser, made for one player on a Galaxy Z Fold 6, unfolded. You defend a magic lantern in a castle hall with towers and a hero who fights beside them.

It takes its spirit from two games: the tower defense of **Dungeon Defenders 2** and the chibi heroes and gear of **Dragon Saga**. All names, characters and art here are original.

## Play

**[Play Lanternkeep](https://oktavianusr.github.io/lanternkeep/game/)**

This is the only link you need. It works on any phone and always shows the latest upload, usually within ten minutes. The menu switches between the **old** and **new** graphics; the game starts with the old ones.

## See everything, by category

| [Monsters](sheets/monsters.md) | [Towers](sheets/towers.md) |
|---|---|
| [![Monsters in the game](sheets/monsters/in-the-game-old.jpg)](sheets/monsters.md) | [![Towers in the game](sheets/towers/in-the-game-old.jpg)](sheets/towers.md) |
| 9 in the game, 8 waiting | 7 in the game, 6 waiting |

| [Heroes](sheets/heroes.md) | [Weapons](sheets/weapons.md) |
|---|---|
| [![The Drake Hunter](sheets/heroes/5-drake-hunter.jpg)](sheets/heroes.md) | [![Six crossbows](sheets/weapons/2-crossbows.jpg)](sheets/weapons.md) |
| 1 in the game, 3 waiting | 1 in the game, 5 waiting |

| [Maps in the game](sheets/maps.md) | [Proposed maps](sheets/maps.md) |
|---|---|
| [![Winding, Spiral and Two paths](sheets/maps/in-the-game-old.jpg)](sheets/maps.md) | [![Two paths, Moonlit garden, Mushroom cave and Snowy rooftop](sheets/maps/proposed.jpg)](sheets/maps.md) |
| 3 in the game: Winding, Spiral, Two paths | 4 waiting: a bigger Two paths, Moonlit garden, Mushroom cave, Snowy rooftop |

Menus and sounds are on one more page: [Other](sheets/other.md).

**Claude or another agent: start at [AGENTS.md](AGENTS.md).** This page is the overview for people. The agreed details live in the files it links to; if they ever differ, those files win.

## Where it stands (1 January 2027)

| Part | State |
|---|---|
| The hero, Drake Hunter | You steer the hero in the game. A separate preview shows the gear, wings, idle life and attacks. |
| Design sheets | Grouped by category in [sheets/](sheets/CONTEXT.md) |
| The playable game | Steps 1 and 2 are built and being tuned: walk, jump, dodge, combo and dragon blast; three maps won after six waves with a boss; nine kinds of monsters, two of them flying; seven towers to build, upgrade and aim with oil; info cards, minimap, menu. Two looks to choose from: the old flat one and the painted one of [sheet 16](sheets/other/16-new-look.jpg). [game/](game/CONTEXT.md) |

## The game

Full design: [_shared/game-design.md](_shared/game-design.md)

- **Heroes** fight with combo hits, a skill tree and class change, and have weapons and armour only they can use. They must stay useful at high levels, which the owner missed in Dungeon Defenders 2.
- **Towers:** you pick 4 types from your private tavern, mix and match them, and place several of each, limited by money and space. You add mods and upgrades before and during a game.
- **Loot:** monsters drop gear with rarity. The heart of the game is the grind for legendary drops, by chance.
- **Enchant and craft:** a failed enchant only loses the materials, never the gear.
- **Monsters:** variety and a mini boss each wave, plus flying monsters with different abilities.
- **Chaos levels** make it harder and change monsters, heroes and towers.
- **Modes:** several, including farm and ranked.
- **Extras:** pets and costumes.
- **View:** behind and above the hero. Drag to turn, pinch to zoom. A wall that blocks the view hides by itself.

### Maps

| Map | How the monsters walk |
|---|---|
| Winding | one road with many turns |
| Spiral | the long way inward, to the lantern in the middle |
| Two paths | from two doors that join into one road |

Pictures of these and of the four proposed ones: [Maps](sheets/maps.md). The fight is confined to a richly decorated castle hall. In the Battle view of Two paths, the buttons partly cover the lantern. In test runs, towers alone hold out longest on Spiral, whose road is twice as long; the owner has not judged yet which map is harder.

## The first hero: Drake Hunter

Full look, and what was rejected: [_shared/look.md](_shared/look.md)

- A chibi hero with green hair, a horned hood, a purple and gold robe, and back wings: drake, raven, frost crystal, moon moth or none.
- One **Wyrm Maw** crossbow, shaped like a black dragon's head.
- **Legendary gear** burns with black dragon flames on the crossbow and cape, and has richer attacks. Common gear is grey with no flames.
- **Attacks:** a shot, a 3-hit combo, and a dragon blast.
- **When idle:** blinks, glances, smiles, shifts weight, checks the crossbow, stretches.
- An **Equipment screen** shows the gear slots and stats. The numbers are only samples.

### How the look was reached

1. Four heroes and six crossbows were drawn: [sheet 1](sheets/heroes/1-hero-looks.jpg), [sheet 2](sheets/weapons/2-crossbows.jpg). The owner picked D, Drake Hunter.
2. The first weapon, two stacked crossbows (design 4), was replaced by design 1, Wyrm Maw.
3. The plain round glow became black dragon flames.
4. The hero was given blinks, expressions and idle movement, then slower wings and a visible left hand.
5. The face took several rounds. Flat, slim and realistic versions were rejected, so six cartoon faces were drawn: [sheet 6](sheets/heroes/6-face-options.jpg). The owner picked 1, Classic chibi.
6. The chin was rounded, and the head now turns from the neck, so the two stay joined.

![Six face options](sheets/heroes/6-face-options.jpg)

## Decisions, and why

| Decision | Why |
|---|---|
| three.js, in a web page | Light to load, nothing to install, and the previews already use it. |
| Not Godot or Unity | They suit an Android store app. This game has one player and a browser. Godot is the first choice if that changes. |
| Not Babylon.js | It has more game features built in, but switching means redoing the 3D parts of the game and the previews. Full comparison: [_shared/three-vs-babylon.md](_shared/three-vs-babylon.md) |
| One public link | It updates from GitHub after each upload and opens on any phone, so there is one address to test with. The private Claude pages are gone (the owner, 1 January 2027). |
| Old and new graphics | The owner prefers the old look and wanted to keep both. Both draw about as many pieces; the old one uses about a third fewer triangles. |
| How progress is saved: to decide again | The first plan was the owner's Claude account, which needs a private Claude page. Not built yet; asked again when loot and saving start. |
| Built only through Claude | The owner describes and plays; Claude writes and tests. |

The whole game is large: a rough guess is over 30 million tokens, spread over months.

## What comes next

The build order and the plan for the current step are in [plan.md](plan.md). In short: tune the fight and the sound, then loot and saving, enchanting and the tavern, flying monsters and Chaos, and last ranked play and more heroes.

Still to do before loot:

- The owner's verdict after playing: the fighting, the new towers and monsters, and smoothness on the Fold in both looks.
- A balance test on all three maps, now that the new towers and monsters are in.
- The owner's verdict on the sound effects, which are in the game now. The towers have no sounds yet.
- A button to switch between common and legendary gear.

Designed, but not in the game yet:

- Six of the nine new [towers](sheets/towers.md): Mimic Chest, Dragon Bellows, Ember Lens, War Drum, Moth Roost and Clockwork Knight.
- Eight of the fourteen new [monsters](sheets/monsters.md).
- Four new [maps](sheets/maps.md).

## What is in here

| Place | What it holds |
|---|---|
| [hero/](hero/CONTEXT.md) | the hero preview and its tests |
| [game/](game/CONTEXT.md) | the playable game and its tests |
| `maps/` | a 3D preview of four proposed maps |
| [sheets/](sheets/CONTEXT.md) | the category pages, the design sheets, and the tools that draw them |
| `game/sounds/` | the sounds the game plays |
| `sounds/test/` | the six test sounds and their listening page |
| [plan.md](plan.md) | the build order, where it stands, and the plan for the current step |
| [_shared/](_shared/game-design.md) | the design, the [style guide](_shared/style-guide.md), the hero's look and the working rules |
| `_tools/` | the checks |
| `.claude/skills/` | the skills Claude uses here |

The folders follow ICM (Interpretable Context Methodology): each has one job and a `CONTEXT.md` that says how to work in it.

## Opening and testing it

- **Open:** use the link at the top. From a copy of this folder, `hero/index.html` opens straight in a browser with an internet connection; the game does not, because it is made of several files that need a web address.
- **Test:** `sh _tools/check.sh`. It needs Node, Python and Playwright with Chromium, which Claude's online sessions already have. It takes about a minute and saves pictures in each `tests/shots/` folder.

Moving to another Claude account: [_shared/moving-accounts.md](_shared/moving-accounts.md).

## Credits

- [three.js](https://threejs.org), MIT licence
- The skills in `.claude/skills/`, all MIT: sources in [_shared/moving-accounts.md](_shared/moving-accounts.md)
- `_tools/links.py` comes from icm-architect, MIT
