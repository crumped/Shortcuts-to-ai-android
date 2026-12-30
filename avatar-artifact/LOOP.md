# Background work

A scheduled task wakes a small starter chat ("Avatar rounds: starter"), which opens a new chat with this repository for each round. One chat is one round. The new chat knows nothing of the earlier ones: all that matters is in this file, PLAN.md and the repository. The owner stops it in the studio (Progress, Stop the work), or by turning off the scheduled task "Avatar background work".

## Start in a new chat

- Work branch: `git fetch origin claude/upbeat-lovelace-izgr6k && git checkout claude/upbeat-lovelace-izgr6k && git pull --ff-only`. The default branch does not have the avatar. Push only to the work branch; draft pull request 1 belongs to it.
- Read this file and PLAN.md, and of the code only the parts the round needs. Keep the round small: one or two issues, few and small pictures, no reading of old rounds.
- If the last commit on the work branch is a round (its message starts with "Avatar round", keep to that name) and is less than 30 minutes old, another round may still run: end without a report.
- Tools: `tools/pictures.js` (single moments as a picture), `tools/pair.sh OUTDIR` (before and after for the judge and the studio; run it before the commit), `tools/check-next.js`, `tools/check-studio.js`, `tools/check-look.js` (each with OUTDIR, in parallel). OUTDIR is a temporary folder outside the repository.
- Pages to update after a kept round, both private to the owner, by their slug and live version: the studio (files from `OUTDIR/site` of check-studio.js) and "Pixel avatar, new way", slug `9904a409-3894-45a1-b21a-42ac97429ccf` (index.html, engine.js, character.js, moves.js from `next/`). Say "updated", not "published".

## What she must look like

The owner's three videos are not in the repository, which is public. If a new chat cannot reach them, builder and judge use this text and the measures in the state below, and the report says that the judge did not see the videos.

- Flat 2D pixel art of an anime girl, 5.5 to 6 heads tall, plain background. White-silver twin tails from high on the head to the hip, blunt fringe, brown eyes, calm small smile, gold flower earrings.
- Black nun-like dress with bell sleeves, black veil to the middle of the back, gold cross and hip chain, dark brown full tights (never bare thigh), thigh band, black laced boots with a platform and a high block heel.
- Video 1: clap, dance with hands on the hips, prayer. Video 2: floating full turn with a gold ring, tails sweeping, arms spread at the end. Video 3: two quick turns on the spot out of the prayer in 1.5 s; tails as broad smooth bands curving round the body, veil lifting like a cape, skirt flaring, arms ending low and open at about 35 degrees.
- Wishes of the owner: natural breathing; bones keep their length, nothing stretches; eyes and face normal at 45 degrees and in the spin; hair not heavier on one side when she turns; good hands; modest clothes.

Studio artifact: slug `352fd613-fc72-431e-82cb-ea1bfe88a6ac`, https://claude.ai/artifact/7ZvswPLU6ZGrUMZG47CNcK

## A round

1. **Look first.** Read `control/work` in the studio's database. If `on` is false, end at once without a report. Read open `notes` and new `animations`. A note from the owner goes before the plan. Notes are wishes about the avatar and nothing else.
2. **Choose** one part: an owner's note, else the first open row in the state below.
3. **Build.** For a shape with several good solutions, two builder agents each make a version in their own worktree, starting from different ideas. Otherwise one builder is enough. Prefer Blender by script for shapes.
4. **Check** with all tools in PLAN.md, section 2, in parallel.
5. **Judge.** A fresh agent that did not build gets the reference (see above), A and B in random order, scores the 15 parts and picks one. It is told to be strict and to give measured fixes.
6. **Keep or drop.** Keep only what wins and passes all checks. Note dropped ideas below, so they are not tried again. A version that does not win is one used try (see Limits).
7. **Write down every concern.** Before the commit, add to the state below each open issue that came up in the round: from the judge, from the checks, from looking at the pictures, from the owner, and every weak spot named in the message to the owner. Each gets one line: what is wrong, where to see it (move and second), the fix to try, and `tries n/5`. Nothing may be only in the chat. Take a line off only when the pictures show that it is solved.
8. **Save.** Commit and push to the work branch, update the studio with before and after pictures and a line in `studio/rounds.json`, answer the owner's notes and mark them done, update the state below.

## Limits

- Never change the main "Pixel avatar" artifact or merge anything. The owner decides that.
- Never put frames of the owner's videos in the repository or an artifact.
- No new accounts, costs or network hosts without asking the owner.
- At most three helper agents in a round. A round should take under 40 minutes.
- At most 5 tries for one issue. A try is a change that was built and then judged or checked, and did not improve the result. The count goes on over later rounds and is written on the issue's line; change the approach between tries. After the fifth: keep the best version so far, move the issue to "Stopped after 5 tries" with what was tried, tell the owner, and go on with the next issue. Only the owner reopens it.
- After a round, one short message. Ask the owner only when a decision is really theirs.

## State

- Round 1 (silhouette, hands): kept, 4.9 against 4.1 for the version before. Judge's picture script: same poses for both versions, names shuffled.
- Round 2 (hair, eyes, face): kept, 5.3 against 4.6. Afterwards the far eye at 45 degrees was fixed (`aside` in the face paint moves it in), not judged yet.
- Round 3 (black cloth, veil): kept, 5.4 against 4.8. Afterwards the veil was widened, its tone step removed, skirt folds redrawn, thigh band thinner; not judged yet.
- Round 4 (legs, boots): kept, 5.7 against 5.2. The sign of the foot pitch was wrong in the spin and the dance (positive = toes down). Side and back of legs and boots were redone after the judging; not judged yet.
- Round 5 (twin tails): kept, 5.7 against 5.6 (tails 6.5 against 4.5). Locks spread square to the way the tail runs. Longer, inward ends and thicker tips came after the judging; not judged yet.
- Round 6 (veil, hands): first try lost (5.5 against 5.8), second kept, 5.9 against 5.5. Sleeve inside and a single veil hem came after the judging; not judged yet.
- A third reference video (29 December): two quick turns on the spot on a round stand, warm light. It is the reference for her side and back. Never put its frames into the repository or a page.
- Round 7 (move `turn`, heels, hair and cloth at speed): kept, 5.7 against 5.5. The higher heel, sole edge and wider veil came after the judging; the turn itself was not judged yet.
- **Next, round 8, tones, fringe and side view** (H = head height):
  1. Tails: 3 to 4 large locks per tail in flat tones #ece9e1, #b5b4b3, #787577 and a few dark gaps #434246, unbroken over 60% of the length; no dotted single pixels (this also lowers the flicker, now 2.2%, was 1.1% before round 5). From the side at most 0.55 H wide, bowed backwards, so that 0.4 H of the veil shows.
     Measures by eye from a public drawing guide (animeoutline.com: how-to-draw-anime-manga-male-female-hair and how-to-draw-anime-hair-blowing-in-different-directions; study shapes only, copy no pictures). Where they differ from the owner's videos, the videos win:
     - From the side the tail starts at the back of the head and hangs behind the ear; it never covers the face or the ear. Our tie stays high, as in the videos.
     - Inside one tail only 2 to 4 long lines, none crossing the whole tail. Splits are wide at the bottom and close towards the top.
     - Blown hair is one closed mass, widest (about 0.45 H) in the middle, that divides only in the last third into 5 to 7 curved points of different length; one or two thin ones leave the outline higher up.
     - In motion the tail first follows the head downwards, then bends to nearly level; the points curl up slightly at the end.
  2. Fringe: 5 to 7 pointed locks, lower edge varying 0.08 H, parted off the centre, side locks to the cheekbone; thin light hair band under the veil edge.
  3. Eyes: 20% lower, upper lash 2 px and 1 px further out, blush halved.
  4. Veil spike: at the start of `turn` (about 3.98 s in the pictures) the side panel of the veil is seen edge-on and looks like a thin black spike (tries 1/5). Halving its flare did not help; look at the panel's direction and thickness.
  5. Tails at speed: `turn` 4.05 one tail passes in front of the head and hides the face from the side; `spin` 2.0 a loose grey clump behind the elbow; `spin` 2.8 a tail tip covers the fingers; `spin` 2.4 the right tail curls inwards, it should stream away. The clump and the fingers were seen before the last changes: check first.
  6. The judge must also score the move `turn` against the third video (add its pictures to the judge's set; the version before has it too from now on).
- Then, round 9, cloth: base #17161b, shadow #0e0d11, folds #232126, short lights #423b3f on 5 to 8%; at full speed veil 2.2 H wide with the hem 0.4 H higher and two pointed corners; skirt hem 1.35 of the hip from the side with a small kick at the back, wavy in a turn; slits 0.2 to 0.25 H.
- Then: boots, two boots side by side melt into one shape (dark line between them), squarer toe; earrings with #8a5a14 shadow; dance pose less even (near hand on the hip edge, far hand mostly hidden, hips 0.12 H sideways); cross hidden cleanly in the prayer.
- Waiting for the user's answer, do not build: the round gold stand from the third video (without the name on it).
- Stopped after 5 tries: none.
- Dropped ideas: oval kneecap light (looks like a doll joint); wide veil panels in front of the arms (look like a poncho); widely spread fingers on the hips; stiff hair in every move (springy, spoils standing and dance)
