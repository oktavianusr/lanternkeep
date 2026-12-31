# Plan

One job: say what gets built next, and in what order. The agreed game is in [_shared/game-design.md](_shared/game-design.md), the look in [_shared/look.md](_shared/look.md).

## Build order

| Step | What it adds | Status |
|---|---|---|
| 0 | Hero preview, three-map battle preview, design sheets | done |
| 1 | Playable hero on the Winding map | part A approved on the Fold ("feels nice"); part B and the dragon blast built, waiting for the owner's feedback |
| 2 | Placing towers, waves, mini bosses, win and lose | built, waiting for the owner to play |
| 3 | Loot, inventory, saved progress (where it is saved is to be decided again) | |
| 4 | Enchant, craft, mods, tavern | |
| 5 | More flying monsters, Chaos levels, farm mode | the first two that fly are in already (the owner's pick, 1 January 2027) |
| 6 | Ranked, challenges, more heroes, class change, pets, costumes | |

**Postponed by the owner, 1 January 2027:** Google login and online saves through Firebase, in a project under their personal Google account. Ask again when step 3 (loot and saving) starts. The game stays a web app.

# Step 1: the playable hero

**Goal:** you walk the Drake Hunter around the Winding map with your thumbs and fight the mushroom monsters. At the end we know one thing: is the fighting fun?

![The hero](sheets/heroes/5-drake-hunter.jpg)
![The arena](sheets/maps/7-arena-maps.jpg)

## What you will be able to do

| Control | On the Fold | On a computer |
|---|---|---|
| Move | left thumb, only in the bottom-left quarter; a stick appears where you touch | W A S D |
| Attack | big button, right thumb | J or left click |
| Dragon blast | skill button | K |
| Jump (added 1 January 2027, asked by the owner) | jump button, right thumb | Space |
| Dodge | dodge button | Shift |
| Turn the view | drag anywhere else | drag |
| Info card (asked by the owner) | tap a tower, the lantern, the hero, a monster or the spikes | click |
| Build a tower | Build button, pick one, walk to the spot, Place | B or 1 to 7, then Enter |
| Upgrade or sell a tower | buttons on its card, 3 levels. Tar Pot, Storm Bell and Boar Gate offer a choice of two at level 3 | the same |
| Menu, which pauses: map, camera view, Reset wave, Debug (from the arena preview, asked by the owner) | button under the minimap | the same, or P |
| Zoom | pinch | scroll |

- **3-hit combo:** each tap does the next hit. 1 is a quick shot, 2 a sweep around the hero, 3 a rising blast that knocks small monsters back. Stop tapping and it starts over.
- **Aim help:** the hero turns to the nearest monster in front, so you don't have to aim with a thumb.
- **Dragon blast:** hits every monster in a line, then recharges.
- **Dodge:** a quick slide. For a short moment nothing can hurt you.
- **Monsters fight back:** a monster near you stops, leans back as a warning, then hits. Without this, dodging would have no use.
- **Hero health:** at zero, the hero is knocked out and returns beside the lantern after 5 seconds. Each further knock-out in the same wave takes 3 seconds longer, up to 15.
- **Walls that hide:** a wall, pillar or balcony between you and the hero fades away, and comes back after.
- **Common or legendary:** a button switches the gear, so you can compare the flames and effects in a real fight.

## What stays simple for now
- All three maps are in, earlier than planned (the owner asked, 1 January 2027). 
- You start with no towers and 400 oil, and build your own (the owner asked, 1 January 2027; first planned for step 2). Lantern oil as the money comes from sheet 9 and is waiting for the owner's yes.
- A map is won after 6 waves, the last with a boss: a big mushroom with twice the health (the owner's yes, 1 January 2027). Then you can keep going without an end; every 6th wave brings the boss again. Between waves, a box shows what comes next, by door.
- Three defenses from the design sheets are in (the owner's yes, 1 January 2027): Tar Pot, Storm Bell and Boar Gate. All seven can be built; picking four comes with the tavern (step 4). The menu and the info card have the style guide's look.
- Six new monsters are in (the owner's pick from [sheet 17](sheets/monsters/17-monsters.jpg), 1 January 2027): Bramble Hound from wave 2, Shield Beetle and Thistle Slinger from wave 3, Soot Bats from wave 4, Candle Priest and Ember Wisp from wave 5. They take the place of mushrooms. Which wave brings which is Claude's suggestion.
- If the lantern goes out, you go back to just before that wave, with the oil and towers you had then.
- The menu switches between the old and the new graphics; the game starts with the old ones (the owner, 1 January 2027).
- No loot, levels, music or saving yet. Sound effects are in (1 January 2027).

## Built in three parts, each one you can play

| Part | You get | You judge |
|---|---|---|
| A | Walk around the hall, turn, zoom, walls that hide | Is it smooth on the Fold? Do the stick and view feel right? |
| B | Combo, dodge, monsters that fight back, health | Is hitting things fun? |
| C | Dragon blast, common or legendary, effects, sound, final tuning | Would you play another wave? |

I stop after each part and wait for what you say. If A is not smooth, that gets fixed before B.

## Sound effects, in part C
In the game since 1 January 2027, waiting for the owner's ear. Made with the `earshot` skill; the files are in `game/sounds/`, and how loud each one is stands at the top of `game/src/sound.js`.
Six test sounds are in `sounds/test/` and on the page [Menus and sounds](sheets/other.md), where they picked, on 31 December 2026: crossbow shot **A** (`shot-a.mp3`), dragon blast **B** (`blast-b.mp3`, a dragon roar with a rush of fire), monster hit **A** (`hit-a.mp3`).

| For | Sounds |
|---|---|
| Hero | shot, sweep, rising blast, dragon blast, dodge, getting hurt |
| Monsters | hit, defeated, warning before an attack |
| Arena | lantern being hit, new wave, quiet hall ambience |

- Legendary gear gets deeper, fiery versions of the attack sounds. Not made yet: the game has no legendary gear to switch to.
- The towers are still silent: they were not on this list. The hit sound plays for the hero's hits only.
- Sounds that repeat get several takes, so they don't grate. The monster hit is the picked file itself, played a little higher or lower each time.
- The game opens with "Tap to start", because browsers allow sound only after a tap. There is a mute button: Sound, in the menu. It remembers the choice.
- The owner judges the sounds by ear; Claude can't hear them.

## Starting numbers
Guesses, to be tuned by playing. All damage and health were multiplied by 20 on 1 January 2027: the owner wants damage to start in the hundreds and grow into the thousands. The lantern keeps 100.

| | Value |
|---|---|
| Hero health | 2,000 |
| Combo damage | 400, 500, 900 |
| Dragon blast | 2,400 to all in the line, every 8 seconds |
| Dodge | about 0.4 seconds, safe for the first 0.25, every 1 second |
| Monster health, wave 1 | small 1,200, medium 1,800, large 8,400 |
| Tower damage, level 1 | bolt 225, frost 125, cannon 500; spikes 150. Level 2 adds 60%, level 3 another 100% |
| Tar Pot | puddle 4 steps wide, slows 30%, burns 125 a second for 4 seconds once lit by a Cannon or the dragon blast |
| Storm Bell | 300 to 3 monsters, 50% more to frosted ones; the hero can ring it every 6 seconds |
| Boar Gate | holds 6 seconds, opens for 6, two on a map; level 2 holds 9, Stone Boar 15. Nothing damages it |
| Tower aim | the monster closest to the lantern, or the one with the most health (a button on the card); frost picks one that isn't slowed yet |
| Oil | start 400; small monster 6, medium 9, mini boss 40, wave cleared 50, and 25 more for each next wave; space 12 |
| Prices | bolt 120, frost 130, cannon 240 (2 space), spikes 120, tar pot 130, storm bell 160, boar gate 90; level 2 costs 75% of the price, level 3 125%; selling gives everything back until the next wave starts, 70% after |
| Between waves | 30 seconds to build, or press Start wave for 1 oil per second left. No countdown before wave 1 |
| New monsters: health, hit, oil | Bramble Hound 900, 200, 6. Shield Beetle 3,000, 260, 12. Thistle Slinger 1,000, 180, 6. Candle Priest 1,600, 140, 12. Soot Bat 500, 100, 2 (they come as four). Ember Wisp 1,100, 220, 9, and its fire burns 60 a second for 4 seconds |
| Taking turns | at most one close hit, two shots and one heavy hit come at the hero at once, mushrooms included |
| Flying monsters | Bolt, Frost, Storm Bell, the hero's shots, rising blast and dragon blast reach them. Cannon, spikes, Tar Pot and the gate don't, and a sweep only catches a dive |
| Monster hits | small 160, medium 240, large 500, with a 0.6 second warning. A jump clears the mini boss's hit |

Monster health grows by 35% of its first-wave value every wave (the owner's pick, 1 January 2027), because the towers alone used to win every wave. That was measured with five free towers. With building, a test player who fights and spends its oil wins waves 1 to 10 on all three maps, and loses wave 1 without the hero fighting.

Option A of the mechanics review (the owner's yes, 1 January 2027) made towers 25% stronger, with better aim and upgrades. In test runs on Winding and Two paths, towers alone hold wave 1 (on Two paths 5 times out of 6) and lose wave 2. On Spiral, whose road is twice as long, they hold waves 1 to 6 alone: it still needs to get harder. A test player who fights wins waves 1 to 6 on all three maps.

With the six new monsters, a stand-in player who fights and spends its oil won waves 1 to 6 in 6 runs out of 6, two on each map, with the lantern untouched. Wave 6 took 55 to 87 seconds instead of 45 to 55. It weighs the same as before: 339,000 triangles. Later that day the scene was slimmed: standing still it draws about 141,000 triangles in the old look and 202,000 in the new one, instead of 212,000 and 272,000.

## What could go wrong

| Risk | Level | Answer |
|---|---|---|
| Not smooth on the phone. The hero alone is 429 pieces and about 200,000 triangles. | High | Join the pieces and simplify them first, in part A. Lower the shadows and flames next if needed. |
| Dark outlines or flames look different after joining | Medium | Compare pictures with the preview, side by side |
| Buttons cover the action | Medium | Buttons stay in the lower corners. Tested at the Fold's screen shape. |
| Fighting feels stiff | Medium | That is why B is separate. A tap during a hit is remembered, and a dodge can interrupt a hit. |

Nothing outside this repo is touched.

## Done when
- [ ] The hero walks everywhere in the hall and never through walls, towers or the lantern.
- [ ] Every control works by touch, two thumbs at once, and by keyboard.
- [ ] The three hits, the blast and the dodge do what is written above.
- [ ] The hero can always be seen from every side of the hall.
- [ ] The checks pass with no errors.
- [ ] The owner has played it on the Fold and says it is smooth and fun.

## For Claude: how to build it
- New folder `game/`: `index.html` and small modules in `src/` (`hall`, `route`, `monsters`, `towers`, `hero-model`, `hero-moves`, `player`, `camera`, `input`, `hud`, `main`). The hero was copied from `hero/index.html`.
- **Hero:** bake static parts into one mesh per material and moving group (body, head, each arm, crossbow, wings, sway locks, robe), as `merge.js` does. Outlines get their own batch. Measure first, then aim for under 60 draw calls and 80,000 triangles. Fire ribbons stay separate.
- **Moves:** split `MOVES.combo` (keys at 0, .38, .82, end 1.75) into three moves. Attack code reads `dummy` and world +Z as forward; make both take the hero's position, facing and target. Buffer one input, about 0.25 s.
- **Player:** circle against wall bounds, tower circles and the lantern. Frame-rate independent.
- **Camera:** follow at `target = hero`, keep yaw, pitch and distance limits as in `main.js`. Remove the clamp that keeps the camera inside the hall. Batch walls, pillars and balcony per side, tagged by side; fade a side when the camera is beyond it. For single pillars, cast one ray to the hero.
- **Input:** pointer events by id, stick on the left 45%, view on the rest, buttons above both. `touch-action:none`. Safe areas respected.
- **Tests** in `game/tests/`, served by a small local server because modules don't load from a file: walk into each wall, each combo hit's damage, blast in a line, dodge safety, knock-out and return, two touches at once, a picture from behind each wall, frame cost. Add them to `_tools/check.sh`.
- Expose `window.lk` hooks for the tests, with a fixed time step.
