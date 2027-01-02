# Pixel avatar

A full-body character in 2D pixel art, on a plain background, as a web page that opens in the Claude app or a browser. No AI is called from the page.

**Current stage: one pose with gentle movement, improved in rounds against a reference picture.** Expressions are back since round 9. Moves are back since round 10.

To continue this avatar or convert another picture, follow [PICTURE-TO-AVATAR.md](PICTURE-TO-AVATAR.md).

## Usage

Open the artifact in Claude. Drag to move, pinch or scroll to zoom. Buttons: stand and five moves, five expressions, then Body, Face, Closer, Further, Joints, Pause. To change her, tell Claude what looks wrong; it updates the same link.

## Rounds

| Round | Done |
|---|---|
| 1 | Proportions, outline, stance and colours measured from the reference. New twin tails, veil, bell sleeves, collar, face, dress, tights and boots |
| 2 | Hair and face. Tails built from separate pointed locks with loose hairs, and narrower. Smooth fringe with V-shaped gaps, bare left temple with hairpin, visible ear, head turned slightly to the right, softer eyes |
| 3 | Clothes, hands, boots. Smooth dress front with one diagonal fold, ribs, silver ornaments and open slits. Ragged bell sleeves, flat silver hands, short strapped boots, gaps between arms and waist |
| 4 | Details. Long loose hairs that leave the tails, narrower half-lowered eyes, hairpin redrawn as a red cross with a gold centre |
| 5 | Movement in this pose. Breathing in whole-pixel steps, blinking at irregular intervals, wind in the hair, veil and sleeves, Pause button. Starts paused when the device asks for reduced motion |
| 6 | Face proportions, measured on a grid over the reference. Shorter rounder chin, narrower face, taller eyes, nose and mouth centred under the eyes |
| 7 | Slimmer body, widths measured on the grid. Narrower upper arms, underbust, thighs, knees, calves and boots; the leg curves in at the knee |
| 8 | Breathing rebuilt. Ribs widen, shoulders and arms lift, waist stretches, head and hips stay steady; 1.7 s in, 2.3 s out, 0.8 s rest |
| 9 | Expressions: calm, smile, surprised, sad, sleepy. Own eyes, mouth and brows, own breathing speed and blinking; the change happens behind a blink |
| 10 | Moves timed from a video of the same character: clap and sing (1.25 s), dance with hands on hips (1.5 s), pray (2 s). Gold flash between moves; hair and veil follow the head a moment later |
| 11 | Skeleton: 15 body joints, bones of fixed length, a chain in each tail. Dance rebuilt as a step-touch from joint positions measured in the video. Joints button shows the bones |
| 12 | Full turn. The body has depth and can be seen from every side, with separate head drawings for turned, side and back. New moves Float and Spin, timed from a second video, with a gold ring and a floor shadow. The standing pose is unchanged |
| 13 | Dance, clap and pray turn the body too. The dance is a turning step: far arm behind the waist, near leg crossing in front. Elbows are placed in depth, so arms keep their length |
| 14 | Head from the side and back redrawn from the video. Hood and veil are one cape from behind, the hood shows as a band between fringe and tail from the side, the tails are fastened further back. Two new in-between views: far eye just visible, and the last of the face from behind. The hood edge moves with the turn |
| 15 | Face, hair and accessories redrawn after the owner's comment on the eyes. One eye drawing per angle, brown iris with the highlight inside it, narrower far eye. Fringe of wide pointed locks, strands swept over the temple, lighter tails. New hairpin, clover earrings, thin chain with a small cross, small tuft on top |
| 16 | Follow: she turns towards the finger or the mouse. Eyes first, then head, then body, hair last; she also looks up and down and turns back after the finger is lifted. The head can turn on its own, apart from the body. Arms turn with the shoulders |
| 17 | Hands and front hair. Every hand redrawn with separate fingers: standing, open and hanging in Float and Spin, on the hips, folded, clapping. Fringe narrower on the far side, so it follows the cheek and the hood shows on both sides; a lock on each side of the face from the front |
| 18 | Face during the spin. New face, fringe and hood edge for the half-turned and side views: small nose, softer chin, ear going under the hood, hairpin at the temple. The near hair tail stays behind the face, and from behind the hood hides the face completely |
| 19 | Eyes when she is turned. Iris no wider than from the front, lash joined to the eye, shine inside the iris, in the turned, half-turned and side views |
| 20 | Head test for a new way of drawing, in [head-test](head-test): a hidden 3D model reduced to pixel art, next to the current avatar. `model.js` holds the model and the drawing, `current.png` is a recording of the current avatar at 72 angles and during the spin. The avatar itself is unchanged |
| 21 | The whole avatar in the new way, in [next](next): full body, all seven moves, five expressions, hair and cloth that swing, gold ring, floor shadow and sparkles. `engine.js` draws, `character.js` is her shape and clothes, `moves.js` holds the moves. Compared with both videos after each step. `tools/check-next.js` checks it. The avatar in `index.html` is unchanged |
| 22 | [PLAN.md](PLAN.md) with improvements, checks, tools and how such models are made now; [LOOP.md](LOOP.md) with the rules for work in the background; the [studio](studio), a page to turn and pose her, chain poses, leave notes and follow the rounds. `tools/build-studio.sh` puts its files together, `tools/check-studio.js` checks it |
| Later | Talking mouth without a move, wave, nod |

## Measurements

The reference is drawn in blocks of 4.235 screen pixels, which makes her about 148 blocks tall. This drawing uses about 1.5 pixels per block, 225 in all, so there is room for more detail. To turn a point in the reference image into a point in the drawing:

- x = 100 + (image x - 517) x 0.359
- y = 16 + (image y - 736) x 0.359

One known difference: the tights cover the whole leg.

## Development

Everything is in `index.html`; there is no build step and no library. Only the button font needs internet.

| To change | Edit |
|---|---|
| Colours | `ramps`, each from dark to light |
| Loose hairs | The curves passed to `wisps` |
| Hair tails | The two spines passed to `bunch`, and the list of locks under each |
| Any other part | Its `part(...)` block in `draw`, listed from back to front |
| Light on cloth and skin | The patches passed to `light` |
| Eyes | `eyeArt`, one letter grid per angle; `gazed` moves the iris |
| How far and how fast she turns to the finger | `lookStep` and `lookPose` |
| Fringe | The locks passed to `fringe` |
| Hands | `handArt`, one letter grid per pose |
| Pendant, earrings, hairpin, tuft | `pendant`, `clover`, `pinAt`, `tuft` |

Each round:

1. Choose one or two areas and enlarge them in the reference.
2. Edit, then compare side by side at the same scale, full body and face.
3. Update the table above, commit, and ask Claude to update the existing artifact.

## Movement

The page redraws about 12 times a second. `draw(time, lid, breath)` makes one drawing and `show()` puts it on screen.

| To change | Edit |
|---|---|
| Wind strength and delay in the hair | The `swing(...)` calls: size, phase, lag |
| Veil and sleeves | The `bend = ...` lines just before those parts |
| Breathing rhythm | `breathAt` |
| Breathing size | `chest` and `arm` |
| Time between blinks | `gap` in `moods` |
| Shape of half-closed and closed eyes | `eyeFor` |
| Moves: joint angles and foot positions over time | `moves` |
| Joint positions | `joints`, `armRest`, `tailRest` |
| How far a joint may turn | `limits` |
| Arms of the moves | The block `Arms of the moves` in `draw` |
| Turn of the body in a move | `yaw` in `moves`, in degrees, positive to the right of the screen |
| Body from the side: width, depth | `girth`, `depths` |
| Float and spin: timing | `spinYaw`, `moves.spin`, `moves.float` |
| Float and spin: hair, veil, legs, arms | `tail`, `veilShape`, `legOf`, `armOf` in `spinFigure` |
| Heads: front, turned, between turned and side, side, back | `frontHead`, `sideHead`, `profile(true)`, `profile()`, `behind` |
| Hood seen from the side and back | `rim`, `cowlRows`, `cowl` |
| Ring | `ring` |
| Expressions | `moods`: eyes, mouth, brows, blush, breathing speed, blinking |

From outside the page, for example in the planned app: `avatar.mood('smile')`. `avatar.move('dance')` starts a move. `avatar.moods` and `avatar.moves` list the names. After `avatar.move('follow')`, `avatar.look(x, y)` makes her look at a point of the drawing (200 wide, 260 high) and `avatar.look()` ahead.
