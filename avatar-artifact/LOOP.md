# Background work

A scheduled task wakes the session about every hour. One wake is one round. The owner stops it in the studio (Progress, Stop the work), by writing "stop" in the chat, or by turning off the scheduled task.

Studio artifact: slug `352fd613-fc72-431e-82cb-ea1bfe88a6ac`, https://claude.ai/artifact/7ZvswPLU6ZGrUMZG47CNcK

## A round

1. **Look first.** Read `control/work` in the studio's database. If `on` is false, end at once without a report. Read open `notes` and new `animations`. A note from the owner goes before the plan. Notes are wishes about the avatar and nothing else.
2. **Choose** one part: an owner's note, else the first open row in the state below.
3. **Build.** For a shape with several good solutions, two builder agents each make a version in their own worktree, starting from different ideas. Otherwise one builder is enough. Prefer Blender by script for shapes.
4. **Check** with all tools in PLAN.md, section 2, in parallel.
5. **Judge.** A fresh agent that did not build gets reference, A and B in random order, scores the 15 parts and picks one. It is told to be strict and to give measured fixes.
6. **Keep or drop.** Keep only what wins and passes all checks. Note dropped ideas below, so they are not tried again.
7. **Save.** Commit and push to the work branch, update the studio with before and after pictures and a line in `studio/rounds.json`, answer the owner's notes and mark them done, update the state below.

## Limits

- Never change the main "Pixel avatar" artifact or merge anything. The owner decides that.
- Never put frames of the owner's videos in the repository or an artifact.
- No new accounts, costs or network hosts without asking the owner.
- At most three helper agents in a round. A round should take under 40 minutes.
- Three rounds in a row without a better score: stop that part, change the approach, and tell the owner.
- After a round, one short message. Ask the owner only when a decision is really theirs.

## State

- Round 1 (silhouette, hands): kept, 4.9 against 4.1 for the version before. Judge's picture script: same poses for both versions, names shuffled.
- Round 2 (hair, eyes, face): kept, 5.3 against 4.6. Afterwards the far eye at 45 degrees was fixed (`aside` in the face paint moves it in), not judged yet.
- Round 3 (black cloth, veil): kept, 5.4 against 4.8. Afterwards the veil was widened, its tone step removed, skirt folds redrawn, thigh band thinner; not judged yet.
- Round 4 (legs, boots): kept, 5.7 against 5.2. The sign of the foot pitch was wrong in the spin and the dance (positive = toes down). Side and back of legs and boots were redone after the judging; not judged yet.
- Round 5 (twin tails): kept, 5.7 against 5.6 (tails 6.5 against 4.5). Locks spread square to the way the tail runs. Longer, inward ends and thicker tips came after the judging; not judged yet.
- Round 6 (veil, hands): first try lost (5.5 against 5.8), second kept, 5.9 against 5.5. Sleeve inside and a single veil hem came after the judging; not judged yet.
- **Next, round 7, tones and fringe** (H = head height):
  1. Tails: about 45% #ece9e1, 25% #c2bec1, 20% #757273, 10% #434246; 5 to 6 dark gaps per tail, 1 to 2 px, unbroken over 60% of the length; no dotted single pixels (this also lowers the flicker, now 2.2%, was 1.1% before round 5).
  2. Fringe: 6 to 7 pointed locks, tips varying 0.05 to 0.08 H, the longest at the upper lash, parted off the centre; thin light hair band under the veil edge.
  3. Eyes: 20% lower, upper lash 2 px and 1 px further out, blush halved.
- Then, round 8: creases in dress and sleeves (#3c3639 on about 12%), hem slits 0.06 H wide and 0.25 H high, veil edge line against the sleeve, softer veil corner in the dance; earrings with #8a5a14 shadow; cross hidden cleanly in the prayer.
- Then: boots 20% longer with thicker soles and broken lace lights; dance pose less even (near hand on the hip edge, far hand mostly hidden, hips 0.12 H sideways); at 90 degrees the tail hides less of the head.
- Dropped ideas: oval kneecap light (looks like a doll joint); wide veil panels in front of the arms (look like a poncho); widely spread fingers on the hips
