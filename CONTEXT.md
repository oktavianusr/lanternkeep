# How the game gets built

One job: take the game forward one playable step at a time.

## One change

1. Say in plain words what will change and what could break. A new build step needs the owner's yes; a fix to the look they asked for does not.
2. Edit the page in its folder. Read that folder's `CONTEXT.md` first.
3. Run `sh _tools/check.sh` and look at the pictures it makes.
4. Update the owner's private preview page (linked in the folder's `CONTEXT.md`).
5. The owner plays it on the phone. Only they can judge feel and smoothness.

## What comes next

The build order, its status and the plan for the next step are in [plan.md](plan.md). After a step, update its status there.

## Where this leaves the ICM method, on purpose

- No numbered stage folders: the work is code, and the build order in `plan.md` is the sequence.
- `hero/index.html` and `battle/index.html` are each over the 8,000-token reading limit, because one page is one file. Search for the part you need. Step 1 builds the game from small files instead.
