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
- **Next, round 3, black cloth and veil** (H = head height):
  1. Four cool tones #101018 #1c1c24 #2c2c36 #44444e at about 25/40/25/10%, no dither, no brown.
  2. Shadow band under the bust 0.08 H high, 3 to 4 diagonal folds at the waist, 3 folds per sleeve from the elbow, in place of straight seams.
  3. Veil: 3 to 4 long folds and one edge light, band in front 0.06 to 0.08 H; in the dance it swings out behind the shoulder; visible behind the arms to the elbow.
  4. Broken grey-blue edge light (#505860) on the outer edges of sleeves, legs and boots, about 40% of the outline.
- Then, round 4, legs and boots: light tone only on the front of the thigh, ending in a point at the knee; below the knee base #482c28, shade #382828, one shin streak; knee shadow 0.05 H; ankle 0.24 H, calf 0.35 H. Boots: shaft 0.28 H, foot 0.46 H, lace strip of 5 to 6 light pixels (#50545c) in place of rings, sole 0.05 H, toe light #3c444c.
- Then, round 5: tail ends as 4 to 6 wedges with loose strands, at most 4 unbroken dark lines per tail; open hand in clapping turned to the viewer; at 90 degrees the tail hides less of the head.
- Dropped ideas: none yet
