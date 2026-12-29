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
- **Next, round 4, legs and boots** (H = head height):
  1. Leg widths: thigh 0.39 H, knee 0.30, calf 0.34 (widest 35 to 40% of the way down, bulging outward), ankle 0.21.
  2. Tights: main tone #482f2c, #674e48 only on the front of the thigh, shade #3b2a2b, edges #281a1c; light kneecap ending in a small dark V; shin one step darker with one 1 px light.
  3. Boots: shaft 0.28 H, foot 0.43 H turned out 15 to 20 degrees, height 0.80 H; vertical lace strip of 5 to 6 marks (#444248) and one ankle crease in place of the rings; sole 0.06 H with a heel notch; small toe light.
- Then, round 5, tails: last 35 to 40% split into 6 to 8 curved locks of unequal length with gaps, tips #8f8d8d, 2 loose strands per tail; at least 5 tips in the dance; open hand in clapping turned to the viewer; at 90 degrees the tail hides less of the head.
- Then: pale inner band of the veil above the fringe (1 to 2 px, #d8d8d8); veil panels in front of the shoulders; sleeves and trunk still merge in the prayer.
- Dropped ideas: none yet
