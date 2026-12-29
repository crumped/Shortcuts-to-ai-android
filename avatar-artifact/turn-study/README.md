# Turn study

Makes the avatar turn all the way round, as in the owner's second reference video. The avatar itself (`../index.html`) is not changed yet.

Artifact: https://claude.ai/artifact/W7hVhU6kcyp71mcJZfAtCF

**Status: full turn built, waiting for the owner's opinion.** The earlier comparison of three methods is in the history of this file. Its limit of 35° to each side no longer applies, because the second video shows the side and back.

## Usage

Open `index.html`, or the artifact. She floats and spins. **Slow motion** shows the single drawings. Drag across her, or use the slider, to turn her by hand. **Gold ring** switches the ring on and off.

## Measured in the second video (5.6 s)

- She floats, feet hanging, one knee up at times. The arms open from about 25° to 90° and close again.
- Two full turns between about 1.0 and 2.5 s. Here they take 1.9 s, so that 15 drawings a second are enough.
- The hair tails follow late and fly outwards. When she stops, they swing across her body.
- From behind: black hood and veil, no face. From the side: one eye, the near tail covers the ear.
- A gold ring stands behind her and turns with her. One half passes in front.

## How it works

Joints have a depth, and each height of the body is an oval, so outline and details move correctly at any angle. What is further away is drawn first. The head has four drawings: front, turned, side and back. All five expressions work on the three that show the face.

## Still different

- The side and back of the head are first drawings. The change between the head drawings is visible in slow motion.
- In the video the hands are folded at the start of the spin.
- The dress chain, white flash and window scenery are left out.

## Next rounds

1. Move the turning body into the avatar, with Float and Spin as moves.
2. Rebuild dance, clap and pray on it. The turning step (`moves.turn`) is ready to compare.
3. Refine the side and back of the head; in-between drawings if needed.
4. Turn towards the finger.

## Development

`avatar-turn.js` is a copy of the drawing code of round 11 plus the turn.

| To change | Edit |
|---|---|
| Timing of spin, arms and knees | `spinYaw`, `moves.spin` |
| Shape of the body from the side | `girth`, `depths` |
| Hair, veil, legs, arms | `tail`, `veilShape`, `legOf`, `armOf` in `spinFigure` |
| Heads | `frontHead`, `sideHead`, `profile`, `behind` |
| Ring | `ring` |

Check from `avatar-artifact/` with `node tools/check-turn.js /tmp/turn`. When this moves into the avatar, the bone length check in `tools/check.js` must measure in depth.
