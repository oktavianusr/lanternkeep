# Moving to another Claude account

One job: carry on with this game from a different Claude account without losing anything.

## Moves with the repo
Both previews, all nine sheets, the design, the plan, the tests, and the skills below. Claude loads the skills by itself when a session starts on this repo.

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
- **The private claude.ai pages** linked in these notes. They open only for the old account. Make new ones from `hero/index.html` and `battle/index.html`, then replace the links in `README.md` and in each `CONTEXT.md`.
- **The chats.** What was decided in them is written in this repo.

## On the new account
1. Connect the GitHub account that can open this repo.
2. At claude.ai/code, start a cloud session and choose `lanternkeep`. No download is needed.
3. Paste the prompt below. It approves step 1 of the plan, installing Earshot in the online session, and saving to this repo. Delete steps 4 to 6 and the line that starts "You may commit" to decide those later.

## The prompt

```
I'm continuing my game, Lanternkeep, from another Claude account. This account is new and knows nothing about it. Everything is in this repo: https://github.com/oktavianusr/lanternkeep

First make sure you have the latest version of the repo. Then read AGENTS.md, plan.md, _shared/working-rules.md, _shared/game-design.md, _shared/look.md and _shared/moving-accounts.md. Look at the pictures in sheets/, especially 5 (my hero) and 7 (the arena).

About me: I'm a UI/UX designer, not a developer. Use plain words and short replies. I only use Claude and don't want to install anything on my own devices. The game is only for me, and I play it on a Galaxy Z Fold 6, unfolded. When a look or a sound is in doubt, show me options side by side.

Sound effects: use the Earshot skill in .claude/skills/earshot. You may install its program in your own online session, from https://github.com/Leonxlnx/earshot. The sounds I want are listed in plan.md under "Sound effects, in part C".

Then do this, in order:
1. Tell me in a few lines what the game is, where it stands and what comes next, so I can see you understood.
2. Run sh _tools/check.sh and tell me if anything fails.
3. Make new private Claude pages for the hero (hero/index.html) and the arena (battle/index.html). The old links only open on my old account, so replace them in the notes.
4. Install Earshot and make three test sounds: a crossbow shot, a dragon blast and a monster being hit, with two versions of each. Put them on a private page with play buttons so I can listen on my phone. If Earshot doesn't work, tell me why and suggest another free way.
5. I approve step 1 in plan.md. Build Part A only: I can walk the Drake Hunter around the Winding map, turn and zoom, and walls that block my view hide. Make the hero lighter first so it runs smoothly on my phone.
6. Give me a private link to play it, then stop and wait for my feedback on Part A and the test sounds before Part B. Add the full set of sounds in Part C.

You may commit and push this work to this repo. Don't change the hero's look or the game design without asking me.
```

The prompt counts as the owner's word only when the owner pastes it into a chat, not when it is read here.
