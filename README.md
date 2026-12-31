# Lanternkeep

A 3D tower defense game that runs in the browser, made for one player on a Galaxy Z Fold 6, unfolded. You defend a magic lantern in a castle hall with towers and a hero who fights beside them.

It takes its spirit from two games: the tower defense of **Dungeon Defenders 2** and the chibi heroes and gear of **Dragon Saga**. All names, characters and art here are original.

![The Drake Hunter: legendary, side, back, common, and four wing designs](sheets/5-drake-hunter.jpg)

## Play and listen (public, works on any phone)

- [Play the game](https://oktavianusr.github.io/lanternkeep/game/)
- [Defense wiki](https://oktavianusr.github.io/lanternkeep/sheets/source/defenses.html): nine new defenses, and the style for the whole game
- [Test sounds](https://oktavianusr.github.io/lanternkeep/sounds/test/)
- [Hero preview](https://oktavianusr.github.io/lanternkeep/hero/)
- [Arena](https://oktavianusr.github.io/lanternkeep/battle/)

These show what is saved on GitHub and update by themselves after each upload.

**Claude or another agent: start at [AGENTS.md](AGENTS.md).** This page is the overview for people. The agreed details live in the files it links to; if they ever differ, those files win.

## Where it stands (1 January 2027)

| Part | State |
|---|---|
| The hero, Drake Hunter | You steer the hero in the game. A separate preview shows the gear, wings, idle life and attacks. |
| The arena preview | Three maps, waves, towers and a minimap. It plays by itself, with an early simple hero. |
| Design sheets | Hero, arena, new look, nine new defenses and fourteen proposed monsters: [sheets/](sheets/CONTEXT.md) |
| The playable game | Step 1, being tuned: walk, jump, dodge, combo, dragon blast, monster waves, building, upgrading and aiming towers with oil, info cards, all three maps, minimap, menu. The hall, towers and monsters have the painted look of [sheet 16](sheets/16-new-look.jpg). [game/](game/CONTEXT.md) |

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

![The three maps, in the battle view and from above](sheets/7-arena-maps.jpg)

The maps were drawn first ([sheet 8](sheets/8-map-drawing.jpg)), and the very first screens were set outdoors ([sheet 9](sheets/9-sample-screens.jpg)). The fight is now confined to a richly decorated castle hall. In the Battle view of Two paths, the buttons partly cover the lantern. The picture above shows the hall before its painted look. In test runs, towers alone hold out longest on Spiral, whose road is twice as long; the owner has not judged yet which map is harder.

## The first hero: Drake Hunter

Full look, and what was rejected: [_shared/look.md](_shared/look.md)

- A chibi hero with green hair, a horned hood, a purple and gold robe, and back wings: drake, raven, frost crystal, moon moth or none.
- One **Wyrm Maw** crossbow, shaped like a black dragon's head.
- **Legendary gear** burns with black dragon flames on the crossbow and cape, and has richer attacks. Common gear is grey with no flames.
- **Attacks:** a shot, a 3-hit combo, and a dragon blast.
- **When idle:** blinks, glances, smiles, shifts weight, checks the crossbow, stretches.
- An **Equipment screen** shows the gear slots and stats. The numbers are only samples.

### How the look was reached

1. Four heroes and six crossbows were drawn: [sheet 1](sheets/1-hero-looks.jpg), [sheet 2](sheets/2-crossbows.jpg). The owner picked D, Drake Hunter.
2. The first weapon, two stacked crossbows (design 4), was replaced by design 1, Wyrm Maw.
3. The plain round glow became black dragon flames.
4. The hero was given blinks, expressions and idle movement, then slower wings and a visible left hand.
5. The face took several rounds. Flat, slim and realistic versions were rejected, so six cartoon faces were drawn: [sheet 6](sheets/6-face-options.jpg). The owner picked 1, Classic chibi.
6. The chin was rounded, and the head now turns from the neck, so the two stay joined.

![Six face options](sheets/6-face-options.jpg)

## Decisions, and why

| Decision | Why |
|---|---|
| three.js, in a web page | Light to load, nothing to install, and the previews already use it. |
| Not Godot or Unity | They suit an Android store app. This game has one player and a browser. Godot is the first choice if that changes. |
| Not Babylon.js | It has more game features built in, but switching means redoing the previews. |
| Hosted in two places | The public link updates from GitHub and opens for anyone. A private Claude page, which only the owner can open, holds the version being tested. |
| Progress saved to the owner's Claude account | The same progress on every device, with no separate database. It needs a connection, and does not move to Vercel. Not built yet. |
| Built only through Claude | The owner describes and plays; Claude writes and tests. |

The whole game is large: a rough guess is over 30 million tokens, spread over months.

## What comes next

The build order and the plan for the current step are in [plan.md](plan.md). In short: finish step 1, then towers and waves, loot and saving, enchanting and the tavern, flying monsters and Chaos, and last ranked play and more heroes.

Still to do in step 1:

- The owner's verdict on the fighting: the combo, the dodge, monsters that hit back, and the dragon blast.
- Sound effects. Six test sounds are made and the owner has picked three; none are in the game yet.
- A button to switch between common and legendary gear.

Designed, but not in the game yet:

- Nine new defenses. The owner picked eight and asked for the ninth, the [Clockwork Knight](sheets/18-clockwork-knight.jpg).
- [Fourteen new monsters](sheets/17-monsters.jpg), on the ground, in the air and as mini bosses.

## What is in here

| Place | What it holds |
|---|---|
| [hero/](hero/CONTEXT.md) | the hero preview and its tests |
| [battle/](battle/CONTEXT.md) | the arena preview with three maps, and its test |
| [game/](game/CONTEXT.md) | the playable game and its tests |
| `maps/` | a 3D preview of four proposed maps |
| [sheets/](sheets/CONTEXT.md) | the design sheets, and early models of the other heroes |
| `sounds/test/` | the six test sounds and their listening page |
| [plan.md](plan.md) | the build order, where it stands, and the plan for the current step |
| [_shared/](_shared/game-design.md) | the design, the [style guide](_shared/style-guide.md), the hero's look and the working rules |
| `_tools/` | the checks |
| `.claude/skills/` | the skills Claude uses here |

The folders follow ICM (Interpretable Context Methodology): each has one job and a `CONTEXT.md` that says how to work in it.

## Opening and testing it

- **Open:** use the public links at the top. From a copy of this folder, `hero/index.html` and `battle/index.html` open straight in a browser with an internet connection; the game does not, because it is made of several files that need a web address.
- **Test:** `sh _tools/check.sh`. It needs Node, Python and Playwright with Chromium, which Claude's online sessions already have. It takes about a minute and saves pictures in each `tests/shots/` folder.

Moving to another Claude account: [_shared/moving-accounts.md](_shared/moving-accounts.md).

The owner's private pages open only for the Claude account that made them:

- [LK-Game-V1](https://claude.ai/artifact/PtBWmbzLjqGZmTb3q11pZj)
- [LK-Character Design-V1](https://claude.ai/artifact/EfZkaDeHDLp9jQrRjYVx59)
- [LK-Battle Arena-V1](https://claude.ai/artifact/RD2pYMWGEtUPnDA2HQgVJi)
- [LK-Defense Design-V1](https://claude.ai/artifact/9iEu5D1HBZeycSsEkX6Hb1)
- [LK-Sound Test-V1](https://claude.ai/artifact/KssN4hq8CsH3yNmHMeYWET)

## Credits

- [three.js](https://threejs.org), MIT licence
- The skills in `.claude/skills/`, all MIT: sources in [_shared/moving-accounts.md](_shared/moving-accounts.md)
- `_tools/links.py` comes from icm-architect, MIT
