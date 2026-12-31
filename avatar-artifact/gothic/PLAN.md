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
| After round 8, corrected version, judge of round 9 | 7 | 8 | 7 | 5 | 7 | 7 | 6.8 |
| Round 9, as judged | 7 | 8 | 7 | 7 | 7 | 7 | 7.2 |
| After round 9, corrected version, judge of round 10 | 7 | 7.5 | 7 | 6 | 7 | 6.5 | 6.8 |
| Round 10, as judged | 7.5 | 8 | 8 | 6.5 | 7 | 7 | 7.3 |
| After round 10, corrected version, judge A of round 11 | 7.5 | 7.5 | 7.5 | 6.5 | 8 | 6.5 | 7.3 |
| Round 11, first version, judge A (lost) | 7 | 7.5 | 7.5 | 6 | 8 | 7 | 7.2 |
| After round 10, corrected version, judge B of round 11 | 7 | 7 | 6.5 | 6 | 7.5 | 6.5 | 6.8 |
| Round 11, second version, judge B | 7 | 7.5 | 7 | 6.5 | 7.5 | 6.5 | 7.0 |
| After round 11, corrected version, judge A of round 12 | 7.5 | 8 | 7.5 | 6.5 | 7.5 | 7 | 7.3 |
| Round 12, first version, judge A (lost) | 7 | 7.5 | 7 | 6.5 | 7.5 | 6.5 | 7.0 |
| After round 11, corrected version, judge B of round 12 | 7 | 7 | 7.5 | 5.5 | 7.5 | 6.5 | 6.8 |
| Round 12, second version, judge B | 7.5 | 7.5 | 7.5 | 6.5 | 7.5 | 7 | 7.3 |
| The same, judge of round 13 | 7 | 7 | 6.5 | 6 | 8 | 6.5 | 6.8 |
| Round 13, as judged | 7 | 7.5 | 7.5 | 6.5 | 8 | 7 | 7.3 |

From round 2 on the judge sees the pictures and scores likeness as well as craft, so only the lines from there on can be compared with later rounds. Compare within one judge: both judges of round 3 were stricter than the one of round 2 (the same version got 7.0 and 6.0). The judge's folder: both versions from the front and turned, density 2 and 3, `face.png`, the four heads cut out of `sheet.png` and enlarged, the bar and the parts of `REFERENCE.md`.

How the face paint works now: `slim` lays out the far eye as the viewer sees it, between `bridge` and `rim`; `side` turns the near eye into a wedge from about 62 degrees on; `few` lets the iris fill the far eye when hardly any room is left. The line of the face from the side is the list `PROFILE` (height, how far out). `stand` 2 turns the body 8 degrees and the head some 6 more by itself, so without `faceHold` the head would be further round in `@50` than the label says, and less far in `@-50`. Since round 9 `faceHold` turns the head back by up to 13 degrees between 34 and 88 degrees to the viewer: the three-quarter face is held, then swings into the profile. The angles named below are the labels; pictures from before round 9 show the head further round at 40 to 75.

The far eye cannot reach over the centre line of the face (`bridge` = 12.9 S): a smaller `bridge` cuts the nose side of the ring open. The fringe is cut in steps by `lockAt`. Skin behind the jaw line, and the back half of the head below 50, is painted in the shadow tone.

The side lock starts at 50 degrees round the head and moves back to 70 on the near side when she turns (`lock` in the face, the first line of the hair). Since round 7 its cut is lowest at the front and rises to the back (`fringeAt`), the long hair is cut away in front of `hoodAt` between 43 and 60, and behind that show the ear (a ball of kind `ear`), the jaw (`jaw` in the face paint: height against depth) and the neck (first row of `BODY`). The strand over the shoulder (`panels`, `top` and `low`) passes behind the ear.

Since round 10 the fringe ends 0.8 higher (38.8 in `fringeAt`) and the shadow band under it is 3.4 deep, so the brows have skin on both sides. The turned `fierce` mouth (`S` over .5) is its own shape, laid out as the viewer sees it: `u` runs from the near end to the far corner.

Since round 11 the lower edge of the jaw is drawn for a turned face (`under` in `engine.js`: height by the distance from the chin towards the ear, as the viewer sees it), with a half tone along it, and `faceHold` lets go between 70 and 92 degrees instead of 64 and 88.

Since round 12 the far eye and the nose of a turned face are decided once for each finished pixel, at its middle (`Rm` and `mid` in the face paint, `ss` handed over by `engine.js`); `px` is the size of one finished pixel and `room` how many of them the far eye has, so an edge can be drawn exactly one pixel wide. Everywhere else the vote of the samples stays: it makes lashes, brows and mouths fuller. Shaded skin in front of shaded skin no longer draws a line (`engine.js`).

Since round 13 the far eye reaches .45 further out between about 60 and 72 degrees (`rim`; the bump fades at `S` .9 to .915, or a cut eye appears at @-82), and from the side (`abs(aside)` over .955) eye, brow and mouth are also decided once for each finished pixel, in `sad` only down to 48 so the frown stays. `fierce` from the side has its own wedge with a fang and a lower lip.

Open, in this order. Sizes in drawn pixels at density 3; the face is about 67 wide. Where this and `REFERENCE.md` differ, the pictures win.
- Far eye from 60 on: closed ring and wider iris since round 13. Left at 66, density 2: only 3 wide, its black runs into the outline of the face; 1 further in, or no outer ring there. At 70 it is a scrap of the eye at the edge: let it go sooner or hold the head (tries 1/5).
- `surprised` at 82, density 2: iris 2 to 3 wide with a ragged edge; goal a closed oval 4 wide, 8 high, light 1 by 2, 1 of white in front (tries 0/5).
- Light of the eye at 82, density 2: one solid column since round 13, but 1 wide where it was 2; goal 2 by 3 (tries 0/5).
- Loose lash pixels outside the ring of the far eye at 50: at density 2 one below the ring, seen in round 12, no fault named by the judge (tries 0/5).
- Depth, front: 7.5 in round 10, with a deeper band under the fringe and a wider shadow on the right cheek (edge moves in towards the chin). Next: a hard shadow under the lower lip, or the cheek plane wider still at density 2 (tries 1/5).
- Far brow at 50: about 4 to 5 long since the face is held, no fault named; look once more (tries 0/5).
- Nose from the side: smoother slope from the eye since round 7, no fault named; still a small knob at density 2 (`PROFILE`) (tries 1/5).
- Chin from the side: notch between lip and chin filled in round 11, clean at density 2 for the judge; the front of lip and chin is still rather a wall. Lash and brow at 82, density 2, are still one black clump in `calm`, `smile` and `sad`, 3 to 4 high at the front: brow 1 to 2 up or shorter, 1 row of skin between them; mouth there a broken step of 5, goal one line of 4 with 2 pink (tries 0/5).
- Face length, front: fringe to chin about 50 on 60 wide, the picture has 0.95 of the width; 4 to 6 longer, chin more pointed. The round 3 chin was already 6 lower, so check it at 50 too (tries 0/5).
- Skin tone: the light tone was chalky (#fff0e6), the judge of round 8 wanted it at least halfway to #fcd5bf. Now #fde4d6 with the half tone #e6b0a1, also on hands and neck, after the judging, not judged yet: three planes must still be told apart (tries 0/5).
- Mouth in `calm`: right corner raised by 1 to 2 in round 9. Lower lip at density 2 only 5 by 1 and off the middle under a line of 9; goal 7 wide with a second row of 4 (tries 1/5).
- Brows from the front, density 2: right one in `calm` a loose pixel, a gap of 1, then a stroke of 4; goal one stroke of 6 falling to the nose. In `sad` the right one touches the lash (outer end 1 up), in `smile` the left one has a hooked pixel. Drawing them once per pixel, at its middle, lost (round 12, judge A: loose dots in `sad`, thinner lashes and mouths); widen or move the stroke instead (tries 1/5).
- Brow at 82: a stub stuck to the fringe in `calm`, broken with 1 to 2 loose pixels in `fierce`; lowered after the judging, not judged yet, still a short scrap. Goal one stroke of 4 by 1, 1 below the hair (tries 0/5).
- Chin at 30, 50 and -50: one straight line to the chin lost (round 11), a full curve with a half tone won. The flat shelf at -50 and the stray pixels on the neck were solved in round 12. Left: the darker neck behind the side lock at -50 ends in a hard upright edge (tries 1/5).
- Jaw: since round 7 light down to the jaw line with the neck in shadow behind it. One judge finds the jaw a little heavy at 82; lift it towards the ear (tries 1/5).
- Fringe: judges disagree. Round 5 preferred steps, round 6 one blunt cut with steps of at most 1, round 10 finds the straight cut ruler-flat: 4 to 5 locks of unequal width (5, 9, 12, 8, 7 at density 2), two hanging 1 lower, dark splits of 1 by 3. The picture shows a straight cut with a slight curve and lines of unequal length, so try the splits first. The higher edge of round 10 makes it a little less heavy. At 82 a loose black tip of 1 at the front corner (tries 0/5).
- Ear at 82: 13 by 17 and flat when judged, wider than the eye; made narrower with one fold line after the judging, not judged yet; goal 8 to 9 wide (tries 0/5).
- `stand` @105: the cheek has a hard step from light to half shadow at the front, and the loose tail beside the ear bends in a wide bow at 30 to 50 (tries 0/5).
- Loose strands at 30 and 50 bulge outwards beside the ear since round 7; the hair fell calmer before. Bring them closer to the head (tries 0/5).
- Shadow on the right cheek, front: judges disagree. One wants one unbroken hard-edged plane 4 to 5 wide from temple to chin, one at most 3, judge B of round 11 only 1 to 2 with a hard edge, as the picture has one light tone there. Try 2 to 3 with a hard edge, no half tone (tries 0/5).
- `surprised`: wide flat mouth liked. The brows stuck to the fringe when judged in round 8 (no room for them); left out after the judging, not judged yet. If the face looks empty without them, the fringe has to go up by 1 there (tries 0/5).
- `sad`: tear blue since round 8, 2 by 3 at density 2 and now read as a stray pixel; goal 2 by 4 with a point on top and 1 of skin under the lash, or none (tries 0/5).
- `sleepy`: heavy flat lid and slack closed mouth since round 6, liked by the judge; the dark line over the lash is wide, look at it at density 2 (tries 0/5).
- `smile`: ring closed below by the lifted lid and blush a bar since round 8; the judge finds the bar flat, the old one rounder: round the corners. Right blush still touches the cheek shadow. Fang 1 by 2 and tongue clear of it after the judging, not judged yet (tries 0/5).
- `fierce`, front: at density 2 one upright tooth of 1 by 2 since round 12, better than the slanted pixels, but in a mouth 13 wide it looks like a crack; goal 2 on top, 1 below, dark kept under it (tries 2/5).
- `fierce` at 82: a fang and a lower lip since round 13, liked. Fang 1 by 2 at density 2, close to the lip; keep 1 dark below it (tries 0/5).
- `smile` at 82: a solid dark wedge of 6 by 4 at density 2; add a tongue of 2 by 1 and a fang of 1 by 1 (density 3: 3 by 1 and 1 by 2), as done for `fierce` (tries 0/5).
- Turned to @-82: a cut second eye and a scrap of brow at the edge in the judged version of round 13; taken out after the judging, not judged yet (tries 0/5).
- `smile` and `fierce` have much the same open dark mouth at density 2, only brows and blush tell them apart; make the smile rounder with more pink (tries 0/5).
- Iris from the front 18 high, the picture has 20 (tries 0/5).
- Stray pixels: `stand` @82 a light patch 4 by 2 on the neck behind the ribbon, fill with neck shadow; @60 a pink one in the ring below the iris, @-82 skin pixels where jaw meets hair: not looked at again since round 4 (tries 0/5).
- `fierce` at 40 to 60 and -50: a slanted snarl since round 10, with a real tooth since round 11, liked by judge B. Left at 50, density 2: mouth 9 by 5 a little blocky, a tick of 1 up at the near corner (lowering that corner opened the edge beside the fang, taken back), fang meets the lip, keep 1 dark red below it. At -50 the far corner goes up, in `calm` the near one: choose one side. The mouth changes shape at `S` .5; look at it in motion (tries 1/5).
- 82 degrees, eye: a block with a flat front at density 2; goal iris 3 to 4 wide with rounded front corners, upper lash 1 to 2 past it towards the nose (tries 0/5).
- Nose, front to 60 degrees: one stroke laid out as the viewer sees it since round 8 (`nk`, material `BLUSH`, darkest tone), so it no longer blurs. At density 3 it was an "L" when judged; upright with one soft shadow pixel after the judging, not judged yet, and still a small step at the top. At 60 whole since round 12; at 30, density 2, now 4 high, the picture is shorter: 2 to 3 (tries 0/5).
- At @-82 the head is only about 70 degrees round and the nose is a small knob there, seen against the hidden half of the face (tries 0/5).
- Turning in motion: since round 9 the head goes a little slower and then swings; since round 11 the swing lies between 70 and 92 degrees. Only seen in still pictures: look at it in motion in `turn` and `spin`, also at the side lock moving back (tries 0/5).
- 60 degrees: the mouth is whole since round 9; at 66 still a short dash at the edge (tries 0/5).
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
- 31 December, round 9 on topic 1 (angles): kept, 7.2 against 6.8, clearly but only for the angles (7 against 5). The head stays in the three-quarter view while the body turns on. After the judging: held longer so that 60 has two eyes, loose lash pixels and the corner of the `fierce` mouth cleaned, an extra cheek shadow nobody could see taken out; not judged again. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: everything but the eyes at 7; the `fierce` mouth when turned, brows and depth are next.
- 31 December, round 10 on topic 1 (`fierce` mouth when turned, brows, depth): kept, 7.3 against 6.8, a moderate win; expression 8 against 7. Fringe a little higher with a deeper shadow band, thin brows clear of the hair, a slanted snarl when turned, wider cheek shadow. After the judging: near end of the snarl tapered, a lower lip, more slope in the `calm` brows, brow at 82 lower; not judged again. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: angles 6.5, then fringe, mouth and nose at 7; the far eye at 60, the turned chin and the fang are next.
- 31 December, round 11 on topic 1 (turned chin, far eye at 60, fang): the first version, with a straight jaw line, lost narrowly (7.2 against 7.3); the second, with a full curved jaw, was kept, 7.0 against 6.8, a narrow win by another judge. The face is held longer, so 60 degrees shows two eyes; a real tooth in the turned snarl; smooth chin from the side. After the judging only the fang from the front became a triangle; not judged again. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: angles 6.5, mouth and nose 6.5; the edge of the far eye at 60 and 66, the jaw at -50 and the brows at density 2 are next.
- 31 December, round 12 on topic 1 (far eye from 60 on, jaw at -50, fang): the first version, with the whole face decided once per pixel, lost (7.0 against 7.3: thinner lashes, brows and mouths); the second, only for the far eye, the turned nose and the front fang, was kept, 7.3 against 6.8, a moderate win by another judge. Jaw at -50 without the shelf, neck without stray pixels. Nothing was changed after the judging. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: angles 6.5, mouth and nose 7; the narrow far eye, the snarl at 82 and the right brow in `calm` are next.
- 31 December, round 13 on topic 1 (far eye from 60 on, face from the side): kept at the first try, 7.3 against 6.8, a moderate win. Closed ring and more iris at 60 and 66, a fang and lower lip in the snarl from the side, cleaner eye there. After the judging: a cut second eye at -82 and a loose white pixel at 82 taken out; not judged again. All checks pass, 1.0% of the pixels change while she stands still. Not mastered: angles 6.5, depth and mouth and nose 7; brow and lash at 82, the smile from the side and the far eye at 66 to 70 are next.
