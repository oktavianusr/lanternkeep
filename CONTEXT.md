# How the game gets built

One job: take the game forward one playable step at a time.

## One change

1. Say in plain words what will change and what could break. A new build step needs the owner's yes; a fix to the look they asked for does not.
2. Edit the page in its folder. Read that folder's `CONTEXT.md` first.
3. Run `sh _tools/check.sh` and look at the pictures it makes.
4. Update the owner's private preview page (linked in the folder's `CONTEXT.md`).
5. The owner plays it on the phone. Only they can judge feel and smoothness.

## Build order

| Step | What it adds | Status |
|---|---|---|
| 0 | Hero preview, three-map battle preview, design sheets | done |
| 1 | Playable hero on the Winding map: move, 3-hit combo, one skill, dodge, walls that hide | next, needs the owner's yes |
| 2 | Placing towers, waves, mini bosses, win and lose | |
| 3 | Loot, inventory, progress saved to the owner's Claude account | |
| 4 | Enchant, craft, mods, tavern | |
| 5 | Flying monsters, Chaos levels, farm mode | |
| 6 | Ranked, challenges, more heroes, class change, pets, costumes | |

## Where this leaves the ICM method, on purpose

- No numbered stage folders: the work is code, and the build order above is the sequence.
- `hero/index.html` and `battle/index.html` are each over the 8,000-token reading limit, because one page is one file. Search for the part you need. Split them into modules in step 1.
