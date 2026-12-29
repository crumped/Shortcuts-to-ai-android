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
- **Next, round 6, veil in front and hands** (H = head height):
  1. Veil: two front panels from the headband beside each cheek, over shoulder and upper arm, inside the tails; 0.25 H wide at the cheek, 0.4 H at the hem, ending 1.8 H below the head top; near panel 0.4 to 0.5 H when turned. Base #131015, 3 long folds #232023, 1 px edge #3c383b. Pale inner band above the fringe.
  2. Hands on the hips: 0.42 H, 4 separate fingers 0.18 to 0.2 H long fanned about 35 degrees, gaps #5a4940, wrist visible 0.1 H.
  3. Praying hands: mirrored on the centre line, 0.55 H tall, about 0.15 H lower so the palms sit on black, one centre line #5a4940.
  4. Clapping: both hands 0.45 to 0.5 H tall, 0.3 to 0.5 H apart, palms facing; 0.25 H of forearm visible; remove the stray pink line at 1.9.
- Then: dress darker (base #18181b, light #2d2c30 on at most 10%), dark gap between the sleeves in the prayer; tail tones (light #e7e6de, mid #bdb8bb, shadow #918c90, gaps #4f4243).
- Then: thigh 0.5 H, calf 0.44 H; crossed laces; at 90 degrees the tail hides less of the head.
- Dropped ideas: oval kneecap light (looks like a doll joint)
