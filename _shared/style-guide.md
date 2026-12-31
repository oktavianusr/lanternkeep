# The style guide

One job: make every Lanternkeep page, sheet, menu and picture look like one game. The owner chose the look of the [defense wiki](../sheets/source/defenses.html) for everything on 1 January 2027. Copy from that page; [sheet 11](../sheets/towers/11-tar-pot-boar-gate.jpg) shows it.

How the hero himself looks is in [look.md](look.md).

## Colours

| Use | Colour |
|---|---|
| Page background, deep purple | `#241b38` |
| Quiet boxes on the background | `#33264f` |
| Cards, cream | `#f0e7d3` |
| Small boxes and tags on a card, sand | `#e2d4b6` |
| Boxes for steps and levels on a card | `#fff8e6`, border `#cdb98d` |
| Card border, gold | `#e8b84a` |
| Titles on purple, and prices | `#ffd97a` |
| Text on cards | `#2a1d44`, quiet text `#5b4a72` |
| Text on purple | `#efe8f7`, quiet text `#cfc3e2` |
| The one word that matters, rose | `#a92f4d` |
| Buttons that take something away, red | `#b8242a`, white text; border `#ff9a94` on dark, `#7d1218` on cream |
| "What your hero does" box | `#4a2d7a`, white text |
| Price pill | `#2a2150` with an oil drop `#ffb02e` |

One look, day and night: no separate light version. Rose is for the point that matters, never decoration.

**Red means you lose something** (the owner, 1 January 2027): Sell, Reset wave, New game, delete, throw away. Every such button is on red, and nothing else is.

## Letters
- **Lilita One** for titles, names, prices and buttons. One colour per title.
- **Inter** for everything you read. 16px, 15px in lists, never under 13px.
- Normal sentence case. No words in all capitals.

## Shapes and layout
- Cards: cream, 3px gold border, 18px round corners. Boxes inside: 10 to 14px corners. Tags and prices: full pills.
- A card reads in this order: picture, name, job in rose, price and tags, skill, numbers, upgrade path, how to use it.
- Choices sit side by side, with a picture of each.
- A small map shows a place better than words: cream road, blue square for the spot, light blue circle for the reach.
- Works from 360px wide to the unfolded Fold, with no sideways scrolling. Anything you tap is at least 44px high.

## 3D models
- Surfaces, outlines and materials follow "The hall, towers and monsters" in [look.md](look.md): painted and detailed. The old flat look is the game's other choice, so a new model must also read well in plain colours. The defenses are painted this way too (the owner, 1 January 2027); [sheet 20](../sheets/towers/20-painted-defenses.jpg) keeps the old flat look beside it, only as a reference.
- Chibi proportions, with an outline you recognise at a glance.
- Towers stand on the round stone base with gold claws. Each level adds one gold ring.
- Each upgrade changes the outline of the shape, not only the colour.
- Give things a face or a joke when it fits: a chest with teeth, a stubborn boar.
- Sheets show the model from the front left, slightly above, with a soft purple shadow and no background.
- Our own names and shapes. Never copy another game's art.

## Words
- Short and plain, a little playful: "Looks like treasure. Has teeth."
- Say what it does, then the number. "30% slower", "every 4 seconds".
- Always name the weak side too.

## During a battle
Cream cards would hide the fight. Over the moving game, use the dark box (`rgba(20,12,40,.82)`) with the gold border and the same letters. Menus, shops and anything that pauses the game use cream cards.

## Done when
- [ ] Only the colours and the two typefaces above are used.
- [ ] It was looked at 360px wide and at the Fold's size, and nothing is cut off.
- [ ] Next to the defense wiki, it looks like the same game.

A new look the owner picks later is written here first, then built.
