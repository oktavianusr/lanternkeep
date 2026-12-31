# Moving to another Claude account

One job: carry on with this game from a different Claude account without losing anything.

## Moves with the repo
The game, the hero and arena previews, every design sheet, the defense wiki, the test sounds, the design, the plan, the tests, and the skills below. Only what has been uploaded to GitHub moves, so upload the latest work first. The public links in [README.md](../README.md) keep working. Claude loads the skills by itself when a session starts on this repo.

| Skills in `.claude/skills/` | For | From | Licence |
|---|---|---|---|
| seven `threejs-*` guides | building the 3D game | [cloudai-x/threejs-skills](https://github.com/cloudai-x/threejs-skills) | MIT |
| `icm-architect` | keeping these folders and notes in order | Jake Van Clief | MIT |
| `karpathy-guidelines` | careful, simple code changes | forrestchang | MIT |
| `earshot` | sound effects, from part C. Needs its program installed in Claude's session; the skill says how | [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) | MIT |

Not included, but useful later:

| Plugin | For | From |
|---|---|---|
| impeccable | polishing menus and screens | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) |

## Does not move
- **The private claude.ai pages.** They open only for the old account. Make new ones, named by the rule in [working-rules.md](working-rules.md) with the same version numbers as in `README.md`:

| Page | Made from |
|---|---|
| LK-Game | `game/index.html` and everything in `game/src/` |
| LK-Character Design | `hero/index.html` |
| LK-Battle Arena | `battle/index.html` |
| LK-Defense Design | `sheets/source/defenses.html` (as the page's `index.html`), `defenses.js` and the pictures it shows from `img/` |
| LK-Sound Test | `sounds/test/index.html` |

Then replace the old links in `README.md`, `plan.md` and each `CONTEXT.md`.
- **The chats.** What was decided in them is written in this repo.

## On the new account
1. Connect the GitHub account that can open this repo.
2. At claude.ai/code, start a cloud session and choose `lanternkeep`. No download is needed.
3. Paste the prompt below. It approves making the new private pages, installing Earshot in the online session when sounds are needed, and saving to this repo. It approves no new building: Claude asks first. Delete the line that starts "You may commit" to decide on saving later.

## The prompt

```
I'm continuing my game, Lanternkeep, from another Claude account. This account is new and knows nothing about it. Everything is in this repo: https://github.com/oktavianusr/lanternkeep

First make sure you have the latest version of the repo. Then read AGENTS.md, plan.md, _shared/working-rules.md, _shared/style-guide.md, _shared/game-design.md, _shared/look.md and _shared/moving-accounts.md. Look at the pictures in sheets/, especially 5 (my hero) and 16 (the look of the hall, towers and monsters). sheets/CONTEXT.md says what I picked and what is still waiting for my answer.

About me: I'm a UI/UX designer, not a developer. Use plain words and short replies. I only use Claude and don't want to install anything on my own devices. The game is only for me, and I play it on a Galaxy Z Fold 6, unfolded. When a look or a sound is in doubt, show me options side by side.

Sound effects: use the Earshot skill in .claude/skills/earshot. You may install its program in your own online session, from https://github.com/Leonxlnx/earshot. The sounds I want, and the three test sounds I already picked, are in plan.md under "Sound effects, in part C".

Then do this, in order:
1. Tell me in a few lines what the game is, where it stands and what comes next, so I can see you understood.
2. Run sh _tools/check.sh and tell me if anything fails.
3. Make new private Claude pages for the five in _shared/moving-accounts.md, with the LK names. The old links only open on my old account, so replace them in the notes.
4. Give me the link to play the game, and ask me for my feedback on what plan.md says is waiting for it.
5. Suggest the next piece of work from plan.md in plain words, with what could go wrong, and wait for my yes before you build it. The playable game already exists in game/: continue it, don't start over.

You may commit and push this work to this repo. Don't change the hero's look or the game design without asking me.
```

The prompt counts as the owner's word only when the owner pastes it into a chat, not when it is read here.
