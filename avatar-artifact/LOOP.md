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
- **Next, round 2, the head and hair tones.** From the judge, H = head height:
  1. Hair colours warm silver, dark to light: #2e2030 (outline only) #58494d #706669 #a99e9f #cec6c7 #f2ebe6 #fbf6f6.
  2. Fringe: one unbroken light patch 0.25 to 0.30 H wide, only 5 to 7 dark strand lines at the outer thirds and the lower edge, edge nearly straight at 0.60 to 0.62 H with teeth of at most 0.03 H, no centre spike, shadow of 1 to 2 px under it, no red cross.
  3. Tails: both the same recipe, about 50% light, 30% mid, 20% dark; 5 to 6 long locks with 1 px lines between; 4 to 5 broad points at the end; root against the veil in every pose, no gap to the chin.
  4. Eyes: 0.09 to 0.10 H tall, 0.19 to 0.21 H wide, flat lash bar of 2 px, one highlight pixel, no blush bars. The owner has complained about eyes at 45 degrees and in the spin: check those first.
  5. Skin #f8e2d6, light #fdeae0, shadow #cab5aa, deep #a8948a; shade under fringe, along the jaw, on the neck. Mouth a soft line, no stray pixel in the spin.
- Then, round 3, black cloth: ramp #131016 #1e1c23 #27242b #3e3a3d, no dither, 6 to 8 diagonal folds in place of straight seams, veil sides wider with a light edge, visible behind the arms to the elbow; pale collar with 2 to 3 folds.
- Then, round 4: boots with lace panel, heel, thick sole; tights darker (#4e3a35) with a knee highlight.
- Known flaws: the open hand in clapping is seen edge-on; at 90 degrees the tail covers most of the head.
- Dropped ideas: none yet
