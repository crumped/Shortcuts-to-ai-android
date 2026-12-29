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
- **Next, round 5, twin tails** (H = head height):
  1. Each tail splits into 5 to 6 locks from 55% of its length, with see-through gaps of 0.03 to 0.05 H; ends staggered over 0.5 H, the longest at the hem or 0.1 H below.
  2. Each lock tapers over its last 0.35 H to 1 px and curves outward; in the dance at least 4 tips fanned over 0.4 H instead of one horn. Tips #8f8d8d.
  3. 2 to 3 stray strands per tail, 1 px wide, 0.2 to 0.3 H long, outside the outline.
  4. Stripes broken into pieces of 0.2 to 0.5 H and 1 to 3 px; inner 30% darker; a shadow 0.15 H long under the tie.
- Then, round 6, hands and veil in front: praying hands lower (tips 0.2 H under the chin), a clear line between them and a palm shadow; four separate fingers and a thumb on the hips; open hand in clapping turned to the viewer. Veil panels beside the face and in front of the shoulders, 0.15 H wide at the ear, 0.3 H at the shoulder, down to the elbow; pale inner band above the fringe.
- Then: thigh 0.5 H, calf 0.44 H; boots a little larger with crossed laces; at 90 degrees the tail hides less of the head; sleeves and trunk merge in the prayer.
- Dropped ideas: oval kneecap light (looks like a doll joint)
