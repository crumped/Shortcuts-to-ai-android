# Turn study

Artifact: https://claude.ai/artifact/W7hVhU6kcyp71mcJZfAtCF

Compares three ways to make the avatar turn her body as in the reference video, instead of always facing the front. The avatar itself (`../index.html`) is not changed.

**Status: waiting for the owner's choice.** Recommended: method 3.

## Usage

Open `index.html`, or the artifact. **Dance** plays the turning step. The slider, or dragging across the figures, turns her by hand.

| Method | Result |
|---|---|
| 1. Sliding layers (`slide`) | Face, hair and pendant shift. The body stays flat |
| 2. Body with depth (`round`) | Body, arms, legs and hair turn and overlap. The head still looks like a front view |
| 3. Depth + drawn head (`drawn`) | Method 2 with a head drawn from the side, mirrored for the other direction |

Not built: every view drawn separately, a 3D model shown as pixels (3D was rejected before), pictures cut from the video.

## Measured in the video

- Turn of about 30 to 35° to each side (estimate). One cycle takes 1.5 s: front, right, front, left.
- The far arm goes behind the waist, the near leg crosses in front, the far hair tail is a narrow strip behind the head.
- One ear is visible, the far eye is narrower.

## Plan after the choice

1. Turned body in the avatar, with the turning step as the dance.
2. Refine the head drawn from the side against enlarged video frames.
3. A half-turned head, only if the change from front to side looks like a jump.
4. Small turns in clap, pray and standing.
5. Eyes, head and body turn towards the finger.

Limit: about 35° to each side. Side and back views do not exist in the references.

## Development

`avatar-turn.js` is a copy of the drawing code of round 11 with a `method` switch.

| To change | Edit |
|---|---|
| Size of the turn | `YAW` |
| Turning step | `moves.turn` and `turned` |
| How the body turns | `rot`, `bodyTurn`, `hipAt`, `hairTurn`, `veilMap` |
| Head from the side | `sideHead` |

Check from `avatar-artifact/` with `node tools/check-turn.js /tmp/turn`. In the avatar, bones will look shorter when turned, so the bone length check in `tools/check.js` must then measure in depth.
