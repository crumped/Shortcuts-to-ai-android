# Plan: make her impressive, one topic at a time

The owner, 30 December 2026: the face is flat and plain, the shoes are not good looking, quality and "badassness" must improve until she is really impressive. "Focus on one topic and master it."

## Rule

- Work on **one topic only**, the first one below that is not marked "mastered". Do not touch other topics; write what you notice there into their list.
- A topic is **mastered** when a fresh judge gives every point of its bar at least 8 of 10, and at least 8.5 on average, in two rounds in a row, and all checks pass. A builder never scores its own work.
- One round takes the one or two lowest points of the topic. Keep a change only if the judge prefers it. At most 5 tries for one point; then keep the best version, write down what was tried, and take the next point. If only such points are left, close the topic as "best so far", say so to the owner, and go on.
- The owner's word goes over the judge's. If the owner says a topic is not good enough, it is open again.

## Tools (from `avatar-artifact/`, OUTDIR outside the repository; run them in parallel)

- Close look: `SRC=$PWD/gothic node tools/pictures.js OUT.png "stand:2:fierce,stand:2@45" 2 "-22,12,44,50" 2.2 3`. The last number is the pixel density: 2 is what the Body view shows, 3 the Face view. Judge both.
- Before and after for the judge: `AV=gothic MOOD=fierce tools/pair.sh OUTDIR`, before the commit.
- Checks: `node tools/check-next.js OUTDIR $PWD/gothic`, `node tools/check-look.js OUTDIR $PWD/gothic`. The goals check-look.js prints for heads tall and hair tones belong to the other avatar.
- Page to update after a kept round: "Gothic halberd avatar", slug `fc21dabf-fffc-476b-80fb-166b948b8fa2`, private to the owner: index.html, engine.js, character.js, moves.js of this folder.

## What the reference shows

**Read `REFERENCE.md`, the parts for the topic at hand.** It was written from two better pictures, with colours and sizes. It also goes to the judge.

**The pictures** are on the page "Avatar references", private to the owner, slug `da148bc4-86b5-44f3-9a53-5cac957982e4`: `front.png` (front, pose), `sheet.png` (front, side, four heads), `face.png` and `boots.png` (enlarged). Get only those the topic needs: load `mcp__claude-artifacts__read_file` with ToolSearch, call it with slug and `paths`, and give the judge the saved files (each comes with its path). The judge compares with the picture; where text and picture differ, the picture wins, except for the owner's rule of modest clothes. Never copy these pictures, or parts of them, into the repository or another page. If they cannot be read, use the text and say so in the report.

## Topics, in order

### 1. Face and fringe: IN WORK

Bar, each point scored 1 to 10:
1. Depth: at least three planes of skin can be told apart from the front, with hard edges that look drawn.
2. Eyes: the first thing one sees; lash, iris, pupil and light can be read at density 2.
3. Expression: each of the six can be named without its label; `fierce` looks dangerous, `calm` amused and sure of herself.
4. Angles: 30, 50, -50 and 82 degrees are as good as the front; no cut eye, no loose pixels.
5. Fringe: heavy, blunt, a few unequal locks, light that follows the head.
6. Mouth and nose: right size, no smudge at density 2.

Scores, by a judge who never knew which version was new; in round 1 without the reference pictures (goal at least 8 each, 8.5 on average, twice in a row):

| | Depth | Eyes | Expression | Angles | Fringe | Mouth, nose | Average |
|---|---|---|---|---|---|---|---|
| Before round 1, seen alone by another judge | 7 | 8 | 6 | 5 | 7 | 7 | 6.7 |
| Before round 1, side by side | 7 | 7.5 | 6 | 4.5 | 7 | 6 | 6.3 |
| After round 1, side by side | 7 | 7.5 | 7.5 | 6.5 | 7 | 7 | 7.1 |
| The same, judged with the reference pictures | 5 | 6 | 6 | 5 | 4 | 6 | 5.3 |
| After round 2, judged with the reference pictures | 7 | 8 | 7 | 6 | 8 | 6 | 7.0 |
| The same, judge A of round 3 | 5 | 8 | 6.5 | 5 | 6.5 | 5 | 6.0 |
| Round 3, first version, judge A | 6 | 8 | 7 | 6 | 6.5 | 7 | 6.8 |
| The same, judge B of round 3 | 5 | 7.5 | 7 | 5 | 6 | 6 | 6.1 |
| After round 3, corrected version, judge B | 7 | 7.5 | 7 | 6 | 6 | 6.5 | 6.7 |
| The same, judge of round 4 | 7 | 7.5 | 7.5 | 5 | 8 | 5.5 | 6.8 |
| Round 4, as judged | 6 | 8 | 7.5 | 6.5 | 8 | 7 | 7.2 |
| After round 4, corrected version, judge of round 5 | 6.5 | 7.5 | 7 | 6 | 6.5 | 6.5 | 6.7 |
| Round 5, as judged | 7.5 | 7 | 7 | 6 | 7 | 7 | 6.9 |
| The same, judge of round 6 | 7 | 7 | 6 | 5 | 7 | 6 | 6.3 |
| Round 6, as judged | 7 | 7 | 7 | 6 | 7 | 7 | 6.8 |
| The same, judge of round 7 | 7 | 8 | 7 | 5 | 7.5 | 7 | 6.9 |
| Round 7, as judged | 7 | 8 | 7 | 7 | 8 | 7 | 7.3 |
| The same, judge of round 8 | 7 | 7.5 | 7 | 6.5 | 8 | 6 | 7.0 |
| Round 8, as judged | 7 | 8 | 7.5 | 7 | 8 | 7.5 | 7.5 |

From round 2 on the judge sees the pictures and scores likeness as well as craft, so only the lines from there on can be compared with later rounds. Compare within one judge: both judges of round 3 were stricter than the one of round 2 (the same version got 7.0 and 6.0). The judge's folder: both versions from the front and turned, density 2 and 3, `face.png`, the four heads cut out of `sheet.png` and enlarged, the bar and the parts of `REFERENCE.md`.

How the face paint works now: `slim` lays out the far eye as the viewer sees it, between `bridge` and `rim`; `side` turns the near eye into a wedge from about 62 degrees on; `few` lets the iris fill the far eye when hardly any room is left. The line of the face from the side is the list `PROFILE` (height, how far out). `stand` 2 turns the body 8 degrees and the head some 6 more by itself, so the head is further round in `@50` than the label says, and less far in `@-50`. The angles named below are the labels.

The far eye cannot reach over the centre line of the face (`bridge` = 12.9 S): a smaller `bridge` cuts the nose side of the ring open. The fringe is cut in steps by `lockAt`. Skin behind the jaw line, and the back half of the head below 50, is painted in the shadow tone.

The side lock starts at 50 degrees round the head and moves back to 70 on the near side when she turns (`lock` in the face, the first line of the hair). Since round 7 its cut is lowest at the front and rises to the back (`fringeAt`), the long hair is cut away in front of `hoodAt` between 43 and 60, and behind that show the ear (a ball of kind `ear`), the jaw (`jaw` in the face paint: height against depth) and the neck (first row of `BODY`). The strand over the shoulder (`panels`, `top` and `low`) passes behind the ear.

Open, in this order. Sizes in drawn pixels at density 3; the face is about 67 wide. Where this and `REFERENCE.md` differ, the pictures win.
- Far eye at 50 degrees, density 2: about 4 wide, running into the edge of the face, looks cut; goal: 1 further in and 1 of skin between lash and edge. Not touched in round 8. Round 7 left out the outer ring when hardly any room is left; the judge saw no gain. Next approach: `rim` smaller by .5 and the nose side let over `bridge`, or the head turned less than the body at 50 (tries 2/5).
- Far brow at 50: a stump of 3 by 2 at the fringe when judged; drawn longer afterwards, not judged yet; goal 5 by 1 falling to the nose, 1 of skin above it (tries 0/5).
- Nose from the side: smoother slope from the eye since round 7, no fault named; still a small knob at density 2 (`PROFILE`) (tries 1/5).
- Chin from the side: a wall of 10 with a square corner when judged in round 7; set back under the lip and rounded after the judging, not judged yet. The brow touches the fringe and nearly the lash at 82 (tries 0/5).
- Face length, front: fringe to chin about 50 on 60 wide, the picture has 0.95 of the width; 4 to 6 longer, chin more pointed. The round 3 chin was already 6 lower, so check it at 50 too (tries 0/5).
- Skin tone: the light tone was chalky (#fff0e6), the judge of round 8 wanted it at least halfway to #fcd5bf. Now #fde4d6 with the half tone #e6b0a1, also on hands and neck, after the judging, not judged yet: three planes must still be told apart (tries 0/5).
- Mouth in `calm`: sure of herself but only mildly amused; raise the right corner by 1 at density 2. At 50 the pink lip is still a short dash (tries 0/5).
- Brows from the front: thin, short and one clear row above the lash since round 8 (`front`), liked. In `fierce` too short when judged, lengthened after the judging, not judged yet (tries 0/5).
- Jaw: since round 7 light down to the jaw line with the neck in shadow behind it. One judge finds the jaw a little heavy at 82; lift it towards the ear (tries 1/5).
- Fringe: two judges disagreed. Round 5 preferred steps, round 6 called the two lifted locks notches and wants one blunt cut with steps of at most 1. Cut almost straight after the judging of round 6 (`lockAt`), not judged yet. Unequal widths like 7, 12, 16 come from the dark lines only. At 82 a loose black tip of 1 at the front corner (tries 0/5).
- Ear at 82: 13 by 17 and flat when judged, wider than the eye; made narrower with one fold line after the judging, not judged yet; goal 8 to 9 wide (tries 0/5).
- `stand` @105: the cheek has a hard step from light to half shadow at the front, and the loose tail beside the ear bends in a wide bow at 30 to 50 (tries 0/5).
- Loose strands at 30 and 50 bulge outwards beside the ear since round 7; the hair fell calmer before. Bring them closer to the head (tries 0/5).
- Shadow on the right cheek, front: this judge wants one unbroken hard-edged plane 4 to 5 wide from temple to chin, the one before at most 3 wide. The plane of round 3 was put back after the judging; not judged again (tries 0/5).
- `surprised`: wide flat mouth liked. The brows stuck to the fringe when judged in round 8 (no room for them); left out after the judging, not judged yet. If the face looks empty without them, the fringe has to go up by 1 there (tries 0/5).
- `sad`: tear blue with a dark lower edge since round 8, named as a gain. At density 2 only 2 by 3 with a step; brow outside nearly touches the wing of the lash (tries 0/5).
- `sleepy`: heavy flat lid and slack closed mouth since round 6, liked by the judge; the dark line over the lash is wide, look at it at density 2 (tries 0/5).
- `smile`: ring closed below by the lifted lid and blush a bar since round 8; the judge finds the bar flat, the old one rounder: round the corners. Right blush still touches the cheek shadow. Fang 1 by 2 and tongue clear of it after the judging, not judged yet (tries 0/5).
- `fierce`: fang a ragged clump at density 2 when judged in round 8, redrawn after the judging but from the front still a small step there; goal a clean 1 by 2 (tries 1/5).
- Iris from the front 18 high, the picture has 20 (tries 0/5).
- Stray pixels: `stand` @82 a light patch 4 by 2 on the neck behind the ribbon, fill with neck shadow; @60 a pink one in the ring below the iris, @-82 skin pixels where jaw meets hair: not looked at again since round 4 (tries 0/5).
- `fierce` @50: mouth only about 7 wide at density 2, the fang read as a hole; a clean upright fang after the judging, not judged yet; raise the near corner by 1. The corner at @-50 is a short spur (tries 0/5).
- 82 degrees: one of skin before the lash and a mouth line about 2 shorter since round 7, no fault named; look once more at density 2 (tries 0/5).
- Nose, front to 60 degrees: one stroke laid out as the viewer sees it since round 8 (`nk`, material `BLUSH`, darkest tone), so it no longer blurs. At density 3 it was an "L" when judged; upright with one soft shadow pixel after the judging, not judged yet, and still a small step at the top (tries 0/5).
- At @-82 the head is only about 70 degrees round and the nose is a small knob there, seen against the hidden half of the face (tries 0/5).
- Between 58 and 62 degrees the far eye goes to nothing in one step; look at it in motion, end with a lash alone. The side lock moving back while she turns was not looked at in motion either (tries 0/5).
- 60 degrees: the mouth is a short dash at the edge, the half smile is lost (tries 0/5).
- Eyes in motion: no glow yet; in `fierce` a short red trail when the head moves fast (tries 0/5).

### 2. Boots

Bar: silhouette alone says "high heeled ankle boot"; cuff, ankle, instep, toe, sole and heel are separate shapes; leather, not plastic (dark base, one sharp light, one reflected light); laces can be read; good from front, 45, 90 and 180 degrees; both boots stay apart when side by side.

Now: straight tubes with a ball for the toe, four dark squares for laces, one bright red, heel hidden from the front. Rebuild the shapes, do not repaint the old ones. Start with a black silhouette at 90 degrees, then shape, then tone, then laces and bow.

### 3. Halberd

Bar: looks huge and heavy; recognised in silhouette at a quarter of the size; blade with bevel, edge light and red engraving; hooked back spike; shaft with wrapped grip and ribbon.

Now: grey, one flat tone, blunt back spike, neck between blade and shaft, the shaft ends above the ground while she stands.

### 4. Stance and moves

Bar: clear line of action, weight on one leg, reads in silhouette; weapon and body move as one; hair and ribbons follow late; bones keep their length, feet do not slide.

Build one at a time: (a) `halberd`: weapon on the shoulder, hip out, chin up; (b) `slash`: long wind-up, one or two drawings of blur, a stop of 2 to 4 drawings on impact, slow recovery; (c) `twirl` of the weapon round the hand; (d) `land`: down on one knee, weapon in the ground.

### 5. Cloth and hair

Headband (judge of round 7): an even arc of 6 to 7, reads as a plain hairband; two flat bands from the bow, widening from 6 to 13 at the temples, cut straight over the hair.

Bar: large folds with hard edges, gathered skirt with red layers, lace at the hem, bow with real loops; hair in few large locks that end in points.

Seen so far: the strip of neck above the collar ends in a square cut on the left, from the front; loose dark pixels under the hem from the hair ends; the back hair is one black slab beside the waist from the front; the loose strands look like wires; the tie reads as a leaf.

### 6. Light and scene

Bar: she stands out from the background at a glance; one mood; nothing costs speed on a phone.

Dark scene with a red moon, crimson light along the edge away from the main light, embers, dust under the feet, wind. Take care: black hair and dress need a lighter edge on a dark ground.

## Notes for every topic

- Speed: the finer pixels draw about 1.8 times as many pixels as before. Only the owner can tell how it runs on a real phone; the button "Fine" switches back.
- What helped so far: decide shadows by hand in the paint, instead of leaving them to the light on the shape; few hard tones; a red-brown shadow for skin instead of grey.
- Skin in the face now has one light tone and one shadow; the four steps of before looked like patches when she turned.
- What did not: a band of white teeth (melts into the skin; one fang on a dark mouth reads better); many even lines in the fringe (looks like a comb).

## Rounds

- 30 December: first pass on topic 1, by the owner's chat. Not judged.
- 30 December, round 1 on topic 1 (angles, expressions): kept, 7.1 against 6.3. Far eye, eye and profile from the side, light on the front of the face, `calm`, `smile` and `fierce` redrawn. All checks pass, 1.0% of the pixels change while she stands still. The judge did not see the reference picture. Not mastered.
- 30 December: two better pictures from the owner, written down in `REFERENCE.md`. They correct topic 1: fringe cut straight, tall ringed irises, thin brows, pink lower lip, pointed chin, one clean shadow band.
- 30 December, round 2 on topic 1 (fringe, eyes): kept, 7.0 against 5.3, the first scores with the reference pictures. Straight fringe with one light line, tall ringed iris in dark purple and pink, thin brows, one shadow band, side lock further back when turned. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: chin, mouth, far eye and profile are next.
- 30 December, round 3 on topic 1 (chin, mouth, profile): kept. Judge A preferred it to the version before, 6.8 against 6.0; after a correction (shorter nose, one light skin tone, narrower mouth) judge B preferred the corrected version, 6.7 against 6.1. Pointed chin about 6 pixels lower, straight cheeks, thin mouth line with a pink lower lip, nose a short stroke. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: nose and chin from the side, far eye, side lock are next.
- 31 December, round 4 on topic 1 (angles): kept, 7.2 against 6.8. New line of the face from the side (nose, lips, notch, chin), far eye at 50 with a filled ringed iris, light skin in one clean tone when turned. After the judging: nose shorter, chin shadow smaller, front cheek plane of round 3 put back. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: angles 6.5, depth 6, mouth and nose 7 are next.
- 31 December, round 5 on topic 1 (depth, angles): kept, 6.9 against 6.7, a narrow win. Hard shadow along the jaw instead of the light spur, nose with a dark core that stays at density 2, fringe in unequal locks, chin and nose tip redrawn from the side. The judge found the far eye open on the nose side, worse than before; closed after the judging, with a longer far brow, not judged again. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: angles 6, then eyes, expression, fringe, mouth and nose at 7.
- 31 December, round 6 on topic 1 (expression, angles): kept, 6.8 against 6.3. `smile`, `surprised` and `sleepy` with new mouths, sleepy lid, tear with an edge, far eye with a closed ring, finer nose tip from the side. The judge found brows and lashes run together in `sad` and `surprised` and `fierce` too cheerful; corrected after the judging together with a straighter fringe, not judged again. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: angles 6, everything else 7.
- 31 December, round 7 on topic 1 (angles): kept, 7.3 against 6.9, a clear win; angles 7 against 5. Slanting side lock with ear, jaw line and neck behind it, shoulder strand behind the ear, smoother nose. After the judging: narrower ear, chin rounded and set back, `fierce` mouth kept inside the face when turned; not judged again. All checks pass. Not mastered: depth, expression, angles, mouth and nose at 7.
- 31 December, round 8 on topic 1 (mouth and nose, expression, at density 2): kept, 7.5 against 7.0. Nose one stroke, crisp light in the eyes, thin brows clear of the lash, blue tear. After the judging: warmer skin, cleaner fangs, soft shadow at the nose, `surprised` without brows, longer `fierce` brows; not judged again. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: depth 7 and angles 7 are next.
