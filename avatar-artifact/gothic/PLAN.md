# Plan: make her impressive, phase by phase

The owner, 30 December 2026: the face is flat and plain, the shoes are not good looking, quality and "badassness" must improve until she is really impressive. "Focus on one topic and master it." On 31 December the owner moved the work from the face to the rest of the figure.

## Rule

The owner, 31 December: "After 10 rounds it looks only slightly better. Let's focus on other elements. Check how it changes the overall image." So:

- **The whole figure counts.** What cannot be seen in the Body view is not worth a round. No work on single pixels.
- **One phase at a time**, the first one below that is not closed. Do not touch other phases; one line in their list is enough for what you notice.
- **Big steps.** A round rebuilds a whole part (shape first, then tone, then detail) and does all points of the phase it can, not one or two. Rebuild the shape; do not repaint the old one.
- **At most 2 rounds for a phase**, a third only if the judge still names this part as the weakest of the whole figure. Then close it as it is, write one line on what is left, and go on. No phase waits for a score of 8.
- **The judge looks at the whole figure first**: before and after beside the reference, from the front at the size of the Body view, then at 50, 90 and 180 degrees, names shuffled. Questions, in this order: Which one is better at first glance? How close is the whole figure to the reference, 1 to 10? Which part is now the weakest? Only then the points of the phase. Keep a change if it wins at first glance and all checks pass. If the judge has to search for the difference, the step was too small: say so in the report.
- **One correction after the judging at most**, for a plain fault. Write short: at most 5 lines per round into this file.
- The owner's word goes over the judge's.

## Tools (from `avatar-artifact/`, OUTDIR outside the repository; run them in parallel)

- Close look: `SRC=$PWD/gothic node tools/pictures.js OUT.png "stand:2:fierce,stand:2@45" 2 "-22,12,44,50" 2.2 3`. The last number is the pixel density: 2 is what the Body view shows, 3 the Face view. Judge both.
- Before and after for the judge: `AV=gothic MOOD=fierce WHOLE=stand:2,halberd:2:fierce tools/pair.sh OUTDIR` (`X_whole.png` and `Y_whole.png` are the first thing the judge sees), before the commit.
- Checks: `node tools/check-next.js OUTDIR $PWD/gothic`, `node tools/check-look.js OUTDIR $PWD/gothic`. The goals check-look.js prints for heads tall and hair tones belong to the other avatar.
- Page to update after a kept round: "Gothic halberd avatar", slug `fc21dabf-fffc-476b-80fb-166b948b8fa2`, private to the owner: index.html, engine.js, character.js, moves.js of this folder.

## What the reference shows

**Read `REFERENCE.md`, the parts for the phase at hand.** It was written from two better pictures, with colours and sizes. It also goes to the judge.

**The pictures** are on the page "Avatar references", private to the owner, slug `da148bc4-86b5-44f3-9a53-5cac957982e4`: `front.png` (front, pose), `sheet.png` (front, side, four heads), `face.png` and `boots.png` (enlarged). Get only those the phase needs: load `mcp__claude-artifacts__read_file` with ToolSearch, call it with slug and `paths`, and give the judge the saved files (each comes with its path). The judge compares with the picture; where text and picture differ, the picture wins, except for the owner's rule of modest clothes. Never copy these pictures, or parts of them, into the repository or another page. If they cannot be read, use the text and say so in the report.

## What the whole figure shows (31 December, beside the pictures)

From far away the face is fine. What gives her away as a simple doll is below the neck: the skirt is a smooth bell with an even band; the bow behind her is two small balls; the legs are thick straight columns that go into boots like rubber boots; the red is too bright; she stands stiff and straight; the axe is a grey blob. Whole figure, first judgement by the owner's chat, not by a judge: about 5 of 10.

## Phases, in order

### 1. Skirt, bow and red: second round NEXT (what is left: see Rounds, 22)

The largest area and most of the outline. Code: `FOLDS`, `puff` (outline of the outer skirt), `peplum`, `bow` with its `loop`s, `BODY` below y 98 (narrow skirt), paint of `drape`, `frill`, `loop`, `ribbon`.
- Red: crimson of `REFERENCE.md` (light red #b02748, base #ac1c3d, dark #6a1228, shadow #400c1b) instead of the bright red, everywhere.
- Outer black skirt, open in front, **gathered up at both sides** into two puffs with 3 to 4 large hard folds each, red pleated frill on its edge. The edge is high in front and at the sides, lower behind, not a level ring.
- Under it a narrower skirt: red panels, black pointed panel with two buttons in the middle, lowest edge a zigzag in dark red. As long as now (owner's rule: modest).
- Red zigzag at the waist instead of the even belt; waist narrower.
- **Bow behind her wider than the hips**, big flat loops with folds, seen from the front on both sides; two tails to the shins, broad, slanting, each with two points.
- Bar: the outline of the skirt alone, all black, looks like the sheet from the front and the side.

### 2. Legs and boots

Code: `legs` (radii of `l.tights`, `l.shaft`, `l.foot`, `l.sole`, `l.heel`).
- Legs: slim, clear taper from thigh to a **narrow ankle** (about half the calf), light curve of the calf, knee only hinted, one long light instead of patches. Full dark tights.
- Boots new, by `REFERENCE.md` and `boots.png`: ankle boot, cuff standing off the leg with a V notch in front, long blunt toe on a platform, slim block heel with an arch, crossed ribbon with two loose ends, dark crimson.
- Bar: the outline from the side alone says "high heeled ankle boot"; both boots stay apart when side by side.

### 3. Halberd and stance

Code: `halberd` shapes, move `halberd` in `moves.js`. The page opens with this move, so it is the first thing the owner sees.
- Weapon: huge; black blade with a broad bright bevel, engraved red line, hooked spike behind, long point on top; dark purple shaft (#421d36, #210f1b) as thick as two fingers, with knobs and a wrapped grip.
- New rest pose from `front.png`: shaft across the shoulders behind the neck, one hand over it, the other arm out and down with spread fingers, weight on one leg, hip out, head tilted, looking up from under the fringe. The old pose stays as `guard`.
- Bar: the pose reads in an all black picture at a quarter of the size and looks dangerous.

### 4. Upper body and headdress

- Bodice: white middle panel with two points and two red crosses, broad dark red tie with a small bow, red bands and yoke with a zigzag edge; neckline closed (modest).
- Sleeves: round short puff, thin red band with bow, black frill. Gloves over forearm and back of the hand with a wide pointed end.
- Headdress: broader ears with a square-pleated frill, flat bow, two flat bands that widen down to the temples instead of the round hair band.

### 5. Long hair

- Back hair in 5 to 7 large locks with pointed ends, a clear light band, moving in the wind; no black slab beside the waist from the front; no loose pixels under the hem.
- The two loose strands broad and flat like ribbons, thinner to the point, instead of wires; two shorter ones curl in front of the shoulders.

### 6. Attack and scene

- Move `slash`: long wind-up, one or two drawings of blur, stop of 2 to 4 drawings, slow recovery. Then `twirl` and `land`, one per round.
- Scene: dark ground with a red moon, crimson light along her edge away from the main light, embers, dust under the feet. Black hair and dress need a lighter edge there. Phones must stay fast.

### Closed

- Face and fringe: best so far, see `FACE.md`. Do not read it without need.

## Notes for every phase

- Speed: the finer pixels draw about 1.8 times as many pixels as before. Only the owner can tell how it runs on a real phone; the button "Fine" switches back.
- What helped so far: decide shadows by hand in the paint, instead of leaving them to the light on the shape; few hard tones; a red-brown shadow for skin instead of grey.
- Skin in the face now has one light tone and one shadow; the four steps of before looked like patches when she turned.
- What did not: a band of white teeth (melts into the skin; one fang on a dark mouth reads better); many even lines in the fringe (looks like a comb).

## Rounds

- 30 and 31 December, 13 rounds on the face: see `FACE.md`. Lesson: from 5.3 to about 7.3, most of it in the first two rounds with the pictures; after that the scores went up and down with the judge, and in the Body view nothing changed.
- 31 December, round 22, phase 1 rebuilt whole: outer skirt from four separate folds a side, frill, narrow skirt, zigzag at the waist, bow of flat loops, tails, crimson. Won clearly at first glance, whole figure 6 against 3.5.
- Correction after the judging, not judged again: front edges tucked under (they stood off like loose rags), widest at half height, deeper behind.
- **Phase 1 needs its second round**: skirt from the side (goal about 2.7 face widths deep, frill in large waves like the sheet), folds from the front still like an umbrella (2 or 3 large ones, ends turned under), bow from the side a flat plate, one tail a thin spike in `turn` 4.47.
- Seen on the way, for phase 4: the upper body is now the weakest part after the skirt from the side.
