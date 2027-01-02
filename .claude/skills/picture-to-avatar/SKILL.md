---
name: picture-to-avatar
description: Turn a reference picture of a character into a moving pixel-art avatar on the engine in avatar-artifact/, and keep improving it in judged rounds. Use this whenever the user attaches or mentions a character picture, sheet or video and wants an avatar, character, sprite or "her/him like the gothic one" from it, wants a new character next to the existing ones, asks to start, plan or continue avatar rounds, or says an avatar looks flat, dated, stiff or not impressive, even if they never say "skill" or "process".
---

# Picture to avatar

A repeatable way to get from a reference picture to a full-body, turnable, moving pixel-art avatar. It is distilled from 46 rounds on two characters, mostly the gothic halberd avatar. What happened there, with the numbers, is in `references/evidence.md`; read it only when you doubt a rule or want to change one.

The method: a hidden 3D model, built from rows of numbers, is reduced to flat pixel art by `engine.js`. What is on screen must look drawn. Earlier attempts failed: plain 3D looked stiff, and hand-drawn 2D could not turn without one drawing per angle.

## Seven principles

1. **Biggest visible thing first.** Outline, pose and materials make the impression; detail does not rescue a wrong shape. Thirteen rounds on the face changed nothing at normal size. One round on the skirt took the whole figure from 3.5 to 6.
2. **Rebuild, don't repaint.** A round replaces a whole part: shape, then tone, then detail. If a judge has to search for the difference, the step was too small.
3. **Measure the reference before drawing.** Write sizes as shares of a body measure, and colours as hex. Guesses cost rounds later.
4. **Someone else judges, blind.** The builder is a poor judge of its own work. A fresh agent sees reference, X and Y, not which is new. Only the winner is kept.
5. **Measure what eyes miss.** Judges see stills and overlook physical faults. They scored an attack 7.5 whose weapon ran through her body. Every such fault becomes a script.
6. **The owner's eye outranks the judge.** Judges praised fangs that the owner saw as white dots. So show the owner early the things owners notice first (stage 3), not after forty rounds.
7. **Stop on time.** Two rounds a part, five tries a fault, then close it and move on. Scores rise about as much by changing judge as by polishing.

## Start

1. The engine, tools and the gothic avatar live in `avatar-artifact/`. If `avatar-artifact/gothic/` is missing, the checkout is a branch without them: `git fetch origin claude/upbeat-lovelace-izgr6k` and base the work on that branch, or on its successor if the repository says so.
2. Is the avatar already there, with a `PLAN.md`? Then go on with its first open phase, as `references/round.md` says. `gothic/` has its own rules in `gothic/PLAN.md` and `LOOP.md`; those win there.
3. Otherwise start at stage 0. Do stages 0 and 1 in one go and show the result, because the owner can react to a picture far better than to a plan.

## Stages

Rounds are upper limits. In total about 20, against 38 for the gothic avatar.

| Stage | What | Rounds | Done when |
|---|---|---|---|
| 0 | Reference and rules | part of 1 | `REFERENCE.md` is filled, pictures are on a private page |
| 1 | Whole figure, rough but right | 1 | every part of the reference is there, in the right size and colour; shown to the owner |
| 2 | Parts, one phase each, largest visible gap first | 2 each | the judge no longer names the part as the weakest, or 2 rounds are used |
| 3 | Owner's look: stand, side, mouths, follow | 1 to 2 | the owner has seen it and their remarks are at the front of the queue |
| 4 | Quality of every move | 4 | checks pass and no physical fault is found in steps of 0.1 s |
| 5 | Signature: one or two own moves, then the scene | 2 to 3 | the move beats the best one so far |
| 6 | The owner's queue, then the judge's weakest part | open | the owner says stop |

### Stage 0: reference and rules

- **Ask for good pictures at once**, in one message, and go on meanwhile with what you have: whole figure from the front, side, back, and a large face. Two sharper pictures raised the gothic face from 5.3 to 7.0 in one round, the largest step it ever made. For moves ask for a screen recording of 5 to 15 s; links to sites with a login do not work.
- **No image of the back or side?** Say which parts are guesses. A generated sheet helps only if all its views agree.
- **Keep the pictures private.** The repository is public. Put them on a private artifact page, with enlarged crops of face, footwear and prop, and note its slug in `PLAN.md`. Ask the owner first: it is their picture. Without it every later judge works from text alone and scores mean less.
- **Set up the folder:** `bash .claude/skills/picture-to-avatar/scripts/new-avatar.sh NAME "Title" [BASE]`, run from the repository root. BASE is the existing avatar closest in build and clothes; default `gothic`, which has the most mature engine and moves. Commit the copy straight away: `pair.sh` compares with the last commit.
- **Fill `REFERENCE.md`** from enlarged crops, brightened for dark clothes. The template asks for outline, proportions, colours, parts, signature features and pose.
- **Owner's standing rules**, unless they say otherwise for this character: modest clothes (full dark tights instead of bare thighs, closed neckline), plain background with the scene as a switch, no picture of theirs in the repository, bones never stretch, same page link for every update.

### Stage 1: the whole figure

Change in this order, and look at a picture after each: proportions and outline (`BODY`, `HEAD`, legs), colours (`RAMPS` in `engine.js`), hair, clothes, footwear, prop, face, pose. Take out everything of the base character that the reference lacks. Read `references/craft.md` first, the sections for the parts you build; it holds what won and what lost.

Put the figure beside the reference as a plain black silhouette too. If it could be anyone, the signature shapes are still too small.

Publish as a new private artifact, and show the owner reference and avatar side by side. Say what is a guess.

### Stage 2: phases

Put the whole figure beside the reference and list what gives it away as a simple doll. Order the parts by how much each changes the picture at normal size. For the gothic avatar that was: skirt and bow, legs and boots, weapon and pose, upper body and headdress, long hair. The face gets its 2 rounds here as well, no more. Write the list into `PLAN.md` as phases.

Each round follows `references/round.md`.

### Stage 3: the owner's look

These are the remarks owners make that no judge made first. Look at each, then ask the owner to try the page on a phone:

- `stand` is a natural pose: weight on one leg, two different arms, small irregular movements. Not a doll with its arms held off.
- The face from the side has a nose, lips and a chin set back, not a flat wall.
- Mouths: no loose light pixels, every expression can be named without its label.
- `follow` moves eyes, head, chest, hips, then feet.
- Both hands are where they should be in every frame of every move.
- Breathing is ribs and shoulders, not the whole upper body bouncing.

### Stage 4: quality of the moves

Look at each move in steps of 0.1 s, whole and zoomed, before changing anything. Four rounds: hands and arms; side and half-turned views; weight and timing; hair and cloth in motion. New moves wait until this is done, because they copy the faults.

### Stage 5: signature

One move only this character would make. Then the scene and effects, which raised the whole picture from 5 to 8 in one round but hide faults, so they come last. See "Attacks" and "Scene" in `references/craft.md`.

## Working by itself

Only when the owner asks for it. One round is one new chat that reads files, not history; everything that matters must therefore be in `PLAN.md`. A chat that lives on and wakes every hour grew to 628,000 tokens and read all of it each time. How the schedule, the starter chat and the stop switch work: `avatar-artifact/LOOP.md` and `STARTER.md`. Say what it costs: every hour means up to 24 rounds a day.

`LOOP.md` names which avatar the rounds work on. Change that only when the owner says so, or two characters compete for the same rounds.

## Report

Short, in plain words: what changed, new against old score in a small table, what is still weak, what was not checked (movement seen only as stills, no real phone, corrections after the judging), the page link. One question at most, and only if the decision is the owner's.
