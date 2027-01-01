# One round

A round takes one part and ends with something to look at. Aim for under 40 minutes and at most three helper agents. Commands run from `avatar-artifact/`; `NAME` is the folder of the avatar, OUTDIR a temporary folder outside the repository.

## Steps

1. **Look first.** The owner's newest remark goes before the plan. Read `NAME/PLAN.md`, the parts of `NAME/REFERENCE.md` for this phase, and only the lines of code you need. Check that the live page matches the last commit before you overwrite it, and that no other round is running.
2. **Look at the part** beside the reference: whole figure, then zoomed, at 0, 50, 90 and 180 degrees.
   `SRC=$PWD/NAME node tools/pictures.js OUT.png "stand:2,stand:2@50,stand:2@90,stand:2@180" 4 "-110,-34,220,264" 1.5`
3. **Rebuild the part.** Shape as a plain silhouette, then tone, then detail. Do every point of the phase you can.
4. **Check,** in parallel. Everything must pass:
   - `node tools/check-next.js OUTDIR $PWD/NAME`: bones, feet, jumps, edges, buttons, phone width. It names the moves it tests, so keep the base moves (`stand`, `clap`, `dance`, `follow`, `pray`, `float`, `spin`, `turn`) or change its list, and add each new move to it.
   - `node tools/check-look.js OUTDIR $PWD/NAME`: silhouettes, flicker. Its goals for heads tall and hair tones belong to the silver avatar.
   - `node tools/check-grip.js NAME`: two-handed props, hands on the shaft and nothing through the trunk
5. **Judge,** before the commit: `AV=NAME WHOLE=stand:2,MOVE:2 tools/pair.sh OUTDIR`. It draws the last commit and the working files with shuffled names. For movement add a strip of 8 to 12 moments in time order; a judge with two stills cannot see stiffness.
6. **Keep or drop.** Keep a version that wins at first glance and passes all checks. One correction afterwards, for a plain fault the judge named; say that it was not judged again. Drop what loses, and write down why, so nobody tries it again.
7. **Write down every concern** in `PLAN.md`, before the commit: what is wrong, where to see it (move and second), the fix to try, `tries n/5`. What is only in the chat is lost.
8. **Save.** `node tools/tidy.js NAME`, commit, push, update the same page, report.

## The judge

A fresh agent for each judging, never the builder, never told which version is new. Give it the reference pictures, `REFERENCE.md`, and the two sets. Text to adapt:

> You are a strict, independent judge of pixel-art characters. You built nothing. Look only at the pictures in FOLDER; open no other folder, no code, and change nothing. REF_* show the character. X_* and Y_* are two versions of our avatar; you are not told which is newer. Differences we want, do not mark them down: OWNER'S RULES.
> Look at the reference, then at X_whole and Y_whole, and write down your first glance before you open anything else.
> 1. Which is better at first glance? Obvious, slight, or did you have to search?
> 2. The whole figure, closeness to the reference and quality, 1 to 10 each.
> 3. Which part of the whole figure is now the weakest?
> 4. This phase, 1 to 10 for X and Y: POINTS.
> 5. Plain faults in each: prop or hair through the body, missing or floating hands, loose pixels, stiff or impossible poses. Name picture and moment.
> 6. The five worst faults of the better one, each with a measured fix in pixels, degrees or colours.
> 7. Anything in the better one that is worse than in the other.
> Strict, no politeness, at most 350 words.

Why these questions in this order: asked for points first, a judge finds small gains and misses that the figure looks the same.

## Reading scores

- **Compare X and Y within one judge only.** The same picture got 7.0 from one judge and 6.0 from the next. A rising line over many rounds proves nothing by itself.
- The first score with the real pictures drops (7.1 to 5.3 for the same face). That is the scale, not the avatar.
- A corrected version often scores lower next time. Keep corrections small.
- "I had to search" means: take a bigger step, or close the phase.

## Limits

- **Two rounds for a phase**, a third only if the judge still calls it the weakest part of the whole figure. No phase waits for a score; "at least 8 before moving on" held the work on the face for a night.
- **Five tries for one fault**, counted over all rounds. A try is a change that was built and did not improve the result. Change the approach each time. After three losses with one idea, keep the old version and change only the moments that are bad: that is how the flying hair was solved on the fifth try.
- After the limit, move the line to "Stopped", tell the owner, go on. Only the owner reopens it.

## Keep it cheap

Few pictures, several moments in one. Output cut to the lines that matter. No history files read as a whole. `PLAN.md` under 16 kB; `tidy.js` moves old rounds to `HISTORY.md`.
