# Picture to avatar: instructions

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
11. Delivered as an artifact that opens in the Claude app. Keep the same link for every update.
12. Later: emotions, short animations and an AI avatar, possibly in an Android app.
13. Each project has its own directory with its workflow described.

### Working choices, can be changed

- The character stays modestly dressed. The current one wears full tights where the reference shows bare thighs.
- The view can be moved and zoomed. Buttons: the moves, the expressions, Body, Face, Closer, Further, Pause.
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
| 7 | Moves, taken from a video when there is one | Eight pictures of one cycle match the video in order, pose and length |

Measure proportions in rounds 1 and 2. In the first avatar the face and body widths were corrected only in rounds 6 and 7, which meant redoing finished work.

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
- **Expressions:** change eyes, mouth and brows together, and switch while the eyes are shut. Brows over a fringe need light hair around them.
- **Moves from a video:** ask for a recording attached to the chat, because Instagram links need a login. Take 8 to 12 pictures a second, count the length of one cycle, list what moves sideways, down and late. Then build the move from those numbers.
- **Changing arm positions:** hide the change behind a short flash instead of bending one drawing into another.
- **Legs** lean in straight lines. A curve from hip to foot looks like rubber.
- **Hair and veil** repeat the head's movement about 0.3 s later at the tips.
- **Speed:** about 12 drawings a second.
- **Test for longer than a few seconds.** One bug appeared only after 45 drawings.

## 5. Tools

Run from `avatar-artifact/`. They need Node with Playwright, and Python with Pillow.

```
node tools/check.js /tmp/avatar
python3 tools/compare.py REFERENCE.jpg /tmp/avatar/drawing.png /tmp/avatar/face.png 76 14 124 68 --zoom 20
```

For a new picture, set `--ref` and `--at` to the same point in both images, for example the top of the head, and `--scale` to the drawing height divided by the figure height in the reference.

Values for the first avatar, also the defaults: `--ref 517,736 --at 100,16 --scale 0.359`. The canvas is 200 x 260 and the figure about 225 pixels tall. The reference picture is not stored in this repository, so attach it again.

How the drawing code works and where to change each part is in [README.md](README.md).

## 6. Current state

Rounds 0 to 7 are done, with three moves: clap, dance, pray. The face, body and breathing were corrected after feedback.

- The latest breathing has not been confirmed by the owner yet.
- The page has been checked in desktop Chromium only, not on a real phone.
- The boots are 1 to 2 pixels wider than in the reference, so the straps stay visible.
- The boot tops, lower legs and hairpin shape are guesses, because the picture hides or blurs them.
- Next: talking without a move, wave, nod.

## 7. Request to copy for a new picture

> Turn the attached picture into a pixel-art avatar. Follow `avatar-artifact/PICTURE-TO-AVATAR.md`. Start with rounds 0 and 1 only, make it a new artifact in a new directory, and show me the result next to the reference before you continue.
