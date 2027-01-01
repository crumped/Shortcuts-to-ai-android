# Background work

A scheduled task wakes a small starter chat ("Avatar rounds: starter"), which opens a new chat with this repository for each round. One chat is one round. The new chat knows nothing of the earlier ones: all that matters is in this file, PLAN.md and the repository. The owner stops it in the studio (Progress, Stop the work), or by turning off the scheduled task "Avatar background work".

## Which avatar: the gothic one first

Since 30 December the rounds work on the gothic halberd avatar, and since 31 December on her whole figure, phase by phase. Until every phase in `gothic/PLAN.md` is closed, each round works in `gothic/` and follows `gothic/PLAN.md` for phase, size of the step, judge, tools and page; where it differs from this file, `gothic/PLAN.md` wins. From this file it takes the start, the steps of a round and the limits. "The two pages" are then the studio (one line in `studio/rounds.json`, with the **whole figure** before and after) and "Gothic halberd avatar"; `next/` and its page stay as they are. An open note from the owner about either avatar still goes first. Last round: 46 (queue A and B: mouths without white dots, natural `stand`, kept); next: task C, `follow`, of the owner's queue in `gothic/PLAN.md`, before every other phase. The state at the end of this file waits for the silver-haired avatar.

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
- Round 8 (tails, fringe): kept, 6.3 against 5.5. The judge had only the text above, not the videos. Ten locks per tail (five large) in flat tones, no stripes; flicker 1.3% (was 2.2%). After the judging the tail shadow became lighter (#908c90) and the tails narrower across; not judged yet.
- **Next, round 9, rest of the head and tails** (H = head height; tail measures: closed mass, 2 to 4 long lines, 5 to 7 curved points in the last third, starts at the back of the head, never over face or ear):
  1. Far eye at 45 degrees: `stand` 2 at 45 only a sliver of it shows at the edge of the face, at -45 a lock covers part of it. Move the eye further in (`aside` in the face paint) or cut the far lock higher (tries 1/5: cutting the far fringe from 24 degrees outwards helped only a little).
  2. Far tail hidden at 45 degrees, thin in `dance` 3.4, so the hair looks heavier on one side: at least 0.15 H should show (tries 1/5: hanging both tails 3 to 5 units further forward showed it, but put the near tail over the face in `turn` 4.05; try moving only the far tail outward, by the angle to the viewer).
  3. Tail from the side still too wide: `stand` 2 at 90 and 270, 0.69 H when judged, goal 0.55; cut from the front edge, and make the rear locks at least 8 px wide without thin streaks (narrowed after the judging, not measured again).
  4. Tail shadow: at most 20% of the tail width, about a third when judged (`pray` 2, `stand` 2, `spin` 4.6); a few dotted dark pixels are left on the right tail in `stand` 2 (tries 0/5).
  5. Tail points: too few and wiry (`stand` 2, `spin` 4.6, `turn` 3.98 and 4.47); 5 to 7 points, 4 to 6 px wide at the root, at most 0.2 H beyond the mass (tries 0/5).
  6. Tails at speed: `turn` 4.05 the near tail still crosses the eye, 0.15 H too low; `spin` 2.0 loose tips behind the elbow; `spin` 2.4 the left tail in the picture curls inwards over the back, it should stream away (tries 0/5). The covered fingers in `spin` 2.8 are solved.
  7. Hands in `turn` 4.05: a brown dotted clump; normal skin tone, one shadow, 3 to 4 finger edges (tries 0/5).
  8. Fringe: still nearly even on both sides, with fine upright streaks; part it more off the centre, side locks to the cheekbone, thin light hair band under the veil edge (tries 0/5).
  9. Eyes: 20% lower, upper lash 2 px and 1 px further out, blush halved; the eye from the side is a cramped dark bar (`stand` 2 at 90) (tries 0/5).
  10. Stray white pixels on top of the head, from the small tuft (all moves) (tries 0/5).
  11. White of the hair slightly dull and yellow (#ece9e1); try a cooler, lighter one (tries 0/5).
  12. Veil at the start of `turn` (3.98 s): was a thin spike, now read by the judge as a solid cape corner; look once more with the new tails (tries 1/5).
  13. The move `turn` was judged from still pictures and without the third video; a judge who can see the video should compare them.
- Then, round 10, cloth: base #17161b, shadow #0e0d11, folds #232126, short lights #423b3f on 5 to 8%; at full speed veil 2.2 H wide with the hem 0.4 H higher and two pointed corners; skirt hem 1.35 of the hip from the side with a small kick at the back, wavy in a turn; slits 0.2 to 0.25 H.
- Then: boots, two boots side by side melt into one shape (dark line between them), squarer toe; earrings with #8a5a14 shadow; dance pose less even (near hand on the hip edge, far hand mostly hidden, hips 0.12 H sideways); cross hidden cleanly in the prayer.
- Waiting for the user's answer, do not build: the round gold stand from the third video (without the name on it).
- Stopped after 5 tries: none.
- Dropped ideas: oval kneecap light (looks like a doll joint); wide veil panels in front of the arms (look like a poncho); widely spread fingers on the hips; stiff hair in every move (springy, spoils standing and dance)
