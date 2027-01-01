# Picture to avatar: instructions

> **For a new character use the skill in [`.claude/skills/picture-to-avatar`](../.claude/skills/picture-to-avatar/SKILL.md) instead.** This file is the record of the first, hand-drawn avatar. Its method (one drawing per angle) was replaced by the hidden 3D model; its measuring and movement rules are carried over into the skill.

How to turn a reference picture into a moving pixel-art avatar, and how to continue the current one. Give this file to Claude together with the picture.

## 1. Requirements

### Set by the owner

1. Match the reference picture as closely as possible.
2. Pixel art in 2D. A 3D version was tried and rejected because it looked bad.
3. Full body.
4. Only the avatar, on a plain background. No scenery or objects from the picture.
5. One pose. Keep improving that pose before adding others.
6. Work in rounds. Each round has one topic and ends with something to look at.
7. Take details from the reference instead of inventing them.
8. Face proportions must match the reference.
9. The body must be as slim as in the reference.
10. Movement: breathing, blinking, hair in the wind. Breathing must look natural, not like bouncing.
11. The character needs joints with defined movements. Moves must not look like the picture is being stretched or seen through a magnifier.
12. Delivered as an artifact that opens in the Claude app. Keep the same link for every update.
13. Later: emotions, short animations and an AI avatar, possibly in an Android app.
14. Each project has its own directory with its workflow described.

### Working choices, can be changed

- The character stays modestly dressed. The current one wears full tights where the reference shows bare thighs.
- The view can be moved and zoomed. Buttons: the moves, Joints, the expressions, Body, Face, Closer, Further, Pause.
- One HTML file, no library, no build step.
- When the device asks for reduced motion, the avatar starts paused.

## 2. Steps for a new picture

Do one round at a time, show it, and wait for feedback.

| Round | Topic | Done when |
|---|---|---|
| 0 | Measure: size of one pixel block, height of the figure, one anchor point, main colours | Reference and drawing line up under one grid |
| 1 | Whole figure: outline and widths of every body part, colours | The outline matches at full size |
| 2 | Face and hair: chin, face width, eye height, nose, mouth, main hair shapes | Each feature is within about 1 pixel |
| 3 | Clothes, hands, shoes | Folds and edges come from the brightened reference |
| 4 | Small details: loose hair, jewellery, pins | They can be read on a phone screen |
| 5 | Movement: wind, blinking, breathing | The film strip and the 600-drawing check are clean |
| 6 | Expressions: calm, smile, surprised, sad, sleepy | Each one can be recognised at 120 pixels wide without its label |
| 7 | Skeleton: joints, limits and bones, see section 5 | Bones keep their length and the Joints button shows them in the right places |
| 8 | Moves, taken from a video when there is one | Eight pictures of one cycle match the video in order, pose and length |

Measure proportions in rounds 1 and 2. In the first avatar the face and body widths were corrected only in rounds 6 and 7, which meant redoing finished work. The skeleton came after the moves, so the moves had to be rebuilt too.

### Each round

1. Compare the area with `tools/compare.py` before drawing. Add `--lift` for dark clothes.
2. Write down the differences in pixels, then redraw.
3. Run `tools/check.js` and look at the pictures it saves, at full size and up close.
4. Correct what is still off, then update the artifact at the same link.
5. Add a row to the rounds table in `README.md`, commit and push.
6. Report briefly: what changed, what still differs, what was a guess, what comes next.

## 3. Drawing rules

- **Proportions first.** Detail does not rescue a wrong outline.
- **Compare widths including the outline.** It adds about 1 pixel on each side.
- **Eyes** carry the expression. Too flat looks stern and leaves the lower face empty. Straight lash lines look angry, so curve them down at the outer end.
- **Eyes in a turn** need their own drawing for each angle. Moving or squeezing the front eye looks wrong. Keep the highlight inside the iris, or it looks like a bite out of it.
- **Hands** need a small drawing for each pose: a plain back of the hand and fingers of different length with a dark gap between them. Turning or bending one shape gives blobs.
- **Fringe in a turn:** on the far side it ends at the cheek. Hair past the face looks like too much hair on one side.
- **Nose and mouth** sit under the midpoint between the eyes.
- **Dark clothes** need soft patches of light and a few irregular folds. Regular stripes look like pleats.
- **Hair** is made of a few wide locks with pointed ends, plus single loose hairs with background visible between them.
- **Gaps** between arms and waist make the figure look slim.
- **Small items** need a dark outline to be readable.
- **Hidden or blurry parts** are guesses. Say so.

## 4. Movement rules

- **Wind:** still at the root, strongest at the tip, movement travels along the hair. Light moves with the cloth.
- **Breathing:** ribs widen, shoulders and arms lift, waist stretches. Head and hips stay still. 1.7 s in, 2.3 s out, 0.8 s rest. Never shift the whole upper body in one piece.
- **Blinking:** half, closed, half, every 2 to 6 seconds at irregular intervals, sometimes twice.
- **Looking at something:** the eyes jump first, the head follows, the body comes last and turns less. Hair swings after the head. Skip the angles where the drawing of the head changes, or it flickers there.
- **Expressions:** change eyes, mouth and brows together, and switch while the eyes are shut. Brows over a fringe need light hair around them.
- **Moves from a video:** ask for a recording attached to the chat, because Instagram links need a login. Take 8 to 12 pictures a second, count the length of one cycle, list what moves sideways, down and late. Then build the move from those numbers.
- **Changing arm positions:** hide the change behind a short flash instead of bending one drawing into another.
- **Never bend the drawing with smooth waves to make a move.** It looks like a magnifier. Use the skeleton in section 5.
- **Hair and veil** repeat the head's movement about 0.3 s later at the tips.
- **Turning:** a flat picture that slides still looks flat. Depth comes from overlap: far arm behind the waist, near leg in front, far hair tail as a strip behind the head. Give each joint a depth and each height of the body an oval. The head needs its own drawings for turned, side and back.
- **Speed:** about 12 drawings a second, 15 in a fast spin.
- **Test for longer than a few seconds.** One bug appeared only after 45 drawings.

## 5. Skeleton

Every move is made by turning joints. Bones keep their length. Nothing is stretched, except a short soft zone at a joint.

| Joint | What it can do | Limit in this avatar |
|---|---|---|
| Pelvis | Moves sideways, sinks, tilts | tilt 12° each way, sinks 9 pixels |
| Waist | Chest turns against the pelvis | 14° each way |
| Neck | Head tilts; face features move to the side she looks at | 15° each way, 2 pixels |
| Shoulder | Upper arm turns, shoulder can drop | set by each move |
| Elbow | Follows from shoulder and wrist, or the forearm swings open | swing 0 to 60° |
| Wrist | Hand turns with the forearm, or stays fixed on the hip | |
| Hip | Leg swings sideways | 28° each way |
| Knee | Follows from hip and foot. A bent leg looks shorter from the front | at most 18% shorter |
| Ankle, foot | Stands flat, or lifts | 8 pixels |
| Hair tails | Chain of small bones, each a little later than the one before | -40° to 35° |

Rules:

- Place feet first. A standing foot does not move. Legs spread wide pull the pelvis down.
- Hands that touch the body are fixed to that body part, and the elbow follows.
- The pelvis tilts against the chest when the weight goes to one leg.
- An arm turned away from the viewer may look up to 14% shorter.
- Before copying a move, mark head, neck, shoulders, elbows, wrists, waist, hips, knees and feet on 8 to 12 pictures of one cycle.
- For a new picture, note the joint positions right after round 1 and draw each part so that it can turn around its joint.

In the page, the **Joints** button shows the skeleton. In the code: `joints`, `limits` and `moves`.

## 6. Tools

Run from `avatar-artifact/`. They need Node with Playwright, and Python with Pillow.

```
node tools/check.js /tmp/avatar
python3 tools/compare.py REFERENCE.jpg /tmp/avatar/drawing.png /tmp/avatar/face.png 76 14 124 68 --zoom 20
```

For a new picture, set `--ref` and `--at` to the same point in both images, for example the top of the head, and `--scale` to the drawing height divided by the figure height in the reference.

Values for the first avatar, also the defaults: `--ref 517,736 --at 100,16 --scale 0.359`. The canvas is 200 x 260 and the figure about 225 pixels tall. The reference picture is not stored in this repository, so attach it again.

How the drawing code works and where to change each part is in [README.md](README.md).

## 7. Current state

Saved on 29 December 2026, after round 19 of the first avatar (see the rounds table in [README.md](README.md)). It has five expressions and six moves: follow, clap, dance, pray, float, spin. The body turns in depth and can be seen from every side.

Artifact: https://claude.ai/artifact/R3bfxnj7FCZwCgP6YiwfdE. Update it at this link, do not make a new one. An earlier test page, https://claude.ai/artifact/W7hVhU6kcyp71mcJZfAtCF, lets you turn her by hand; it is no longer updated.

- After round 14 the owner said the face, hair and accessories need rework and the eyes look bad when she turns. Round 15 answers that. After round 16 the owner asked for better hands and less front hair on one side when she turns; round 17 answers that. After round 17 the owner said the face is still weird during the spin; round 18 answers that. After round 18 the owner said the eyes do not look normal at about 45 degrees; round 19 answers that and the owner has not seen it yet.
- The page has been checked in desktop Chromium only, not on a real phone.
- The head uses five views (front, turned, between turned and side, side, back). They change in one step, at 13, 48, 74 and 109 degrees.
- Differences from the second video: hands are not folded at the start of the spin; the dress chain and white flash are left out.
- The ring and floor shadow appear only in Float and Spin, because the owner asked for a plain background.
- The boots are 1 to 2 pixels wider than in the reference, so the straps stay visible.
- The boot tops, lower legs and hairpin shape are guesses, because the picture hides or blurs them.
- The joint limits and body depths are estimates.

### New way of drawing (round 20)

The owner said the drawings per angle do not get as good as the reference and agreed to a new plan: a hidden 3D model that is shown as 2D pixel art. What is on screen must still look like flat pixel art. `head-test/` shows the head only, next to the current avatar. Order after the owner agrees with the look: body and clothes, then the moves, then hair and cloth physics, light and effects. Until then the avatar in `index.html` stays as it is.

### The whole avatar in the new way (round 21)

The owner said the head test looks promising and asked for the full scope. It is in `next/`, and `index.html` in the folder above is still the old avatar.

- `engine.js`: WebGL 2 in three steps: surface (material, tone, part, depth), vote (one material per pixel), ink (palette, outline, contact shadow, edge light). It knows nothing about her.
- `character.js`: shapes as rows of numbers, paint per part, skeleton, springs for sleeves, veil and skirt, chains of points for the hair.
- `moves.js`: each move gives a pose for a time. Also expressions, breathing, blinks and the change between moves.
- `node tools/check-next.js OUTDIR` checks bones, feet, jumps, edges, expressions, buttons and page width, and saves pictures.
- Differences from the videos that remain: her eyes are larger and rounder, her hair is smoother with less contrast, and she wears full tights on purpose.
- Not measured: speed on a real phone.

### Next steps

1. Follow [PLAN.md](PLAN.md) and [LOOP.md](LOOP.md): the owner said `next/` looks dated and wants work in the background, with an editor in `studio/`.
2. Correct what the owner names. Ideas: finer hair ends, eyes closer to the videos.
3. Later: talking without a move, wave, nod.

To continue, attach the reference picture again, and the video if the work is about moves. Neither is stored in the repository. Then write:

> Continue the pixel avatar. Read `avatar-artifact/PICTURE-TO-AVATAR.md`, section 7, and start with the first open step.

## 8. Request to copy for a new picture

> Turn the attached picture into a pixel-art avatar. Follow `avatar-artifact/PICTURE-TO-AVATAR.md`. Start with rounds 0 and 1 only, make it a new artifact in a new directory, and show me the result next to the reference before you continue.
