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

Scores, by a judge who saw neither the reference picture nor which version was new (first round that counts; goal at least 8 each, 8.5 on average, twice in a row):

| | Depth | Eyes | Expression | Angles | Fringe | Mouth, nose | Average |
|---|---|---|---|---|---|---|---|
| Before round 1, seen alone by another judge | 7 | 8 | 6 | 5 | 7 | 7 | 6.7 |
| Before round 1, side by side | 7 | 7.5 | 6 | 4.5 | 7 | 6 | 6.3 |
| After round 1, side by side | 7 | 7.5 | 7.5 | 6.5 | 7 | 7 | 7.1 |

How the face paint works now: `slim` lays out the far eye as the viewer sees it, between `bridge` and `rim`; `side` turns the near eye into a wedge from about 62 degrees on. `stand` 2 turns the body 8 degrees and the head some 6 more by itself, so the head is further round in `@50` than the label says, and less far in `@-50`. The angles named below are the labels.

The pictures and `REFERENCE.md` came during round 1, so neither its drawing nor its scores took them into account: compare the face with them first. Where a line below differs from `REFERENCE.md`, that text wins (fringe cut straight, one clean shadow band, thin brows, pink lower lip, tall ringed iris).

Open, in this order (sizes in screen pixels of the judge's pictures, density 3; one drawn pixel is about 2):
- 82 degrees: the eye is right in kind but thin, 12 wide and 24 tall; make it 15 to 18 wide by moving the back edge towards the ear, the dark bar in front of the iris only one pixel wide, the lash rising backwards. The side lock covers the back of the eye at 90, so it may have to be cut there (tries 0/5).
- 50 degrees: the far eye still touches the edge of the face, in `calm` and `fierce`; keep one column of skin (`rim-.55`) (tries 0/5).
- Between 58 and 62 degrees the far eye goes from a dark red slit to nothing in one step, and is gone in `stand` 62; look at it in motion, end with a lash alone (tries 0/5).
- 60 degrees: the mouth is a short dash at the edge, the half smile is lost (tries 0/5).
- Depth: the middle of the face is one flat plane; hard shadow under the nose 6 to 9 wide and 3 high, lip shadow 18 to 21 wide, cheek shadow 3 to 6 deeper at eye height (tries 0/5).
- Forehead shadow is only a thin strip at density 2; one clean band down to the lash, as in `REFERENCE.md` (tries 0/5).
- Fringe: reads as a comb of even teeth, and the light ring is broken into small dashes; cut it straight with 5 to 7 thin lines and one thin curved light, as in `REFERENCE.md` (tries 0/5).
- `smile`: became small and tame, a dark blob at density 2; 6 wider, perhaps with a clear fang, without coming close to `fierce` again (tries 0/5).
- `fierce`: the right corner of the grin breaks into steps, the fang barely reads (make it 3 by 6), brow and lash on the left melt together (one pixel of skin between) (tries 0/5).
- `sleepy`: round open mouth like `surprised`; a flat, slack one (tries 0/5).
- `sad`: the tear reads as stray white pixels; from the side her mouth and eye hardly look sad (tries 0/5).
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

Bar: large folds with hard edges, gathered skirt with red layers, lace at the hem, bow with real loops; hair in few large locks that end in points.

Seen so far: the strip of neck above the collar ends in a square cut on the left, from the front; loose dark pixels under the hem from the hair ends; the back hair is one black slab beside the waist from the front; the loose strands look like wires; the tie reads as a leaf.

### 6. Light and scene

Bar: she stands out from the background at a glance; one mood; nothing costs speed on a phone.

Dark scene with a red moon, crimson light along the edge away from the main light, embers, dust under the feet, wind. Take care: black hair and dress need a lighter edge on a dark ground.

## Notes for every topic

- Speed: the finer pixels draw about 1.8 times as many pixels as before. Only the owner can tell how it runs on a real phone; the button "Fine" switches back.
- What helped so far: decide shadows by hand in the paint, instead of leaving them to the light on the shape; few hard tones; a red-brown shadow for skin instead of grey.
- What did not: a band of white teeth (melts into the skin; one fang on a dark mouth reads better); many even lines in the fringe (looks like a comb).

## Rounds

- 30 December: first pass on topic 1, by the owner's chat. Not judged.
- 30 December, round 1 on topic 1 (angles, expressions): kept, 7.1 against 6.3. Far eye, eye and profile from the side, light on the front of the face, `calm`, `smile` and `fierce` redrawn. All checks pass, 1.0% of the pixels change while she stands still. The judge did not see the reference picture. Not mastered.
- 30 December: two better pictures from the owner, written down in `REFERENCE.md`. They correct topic 1: fringe cut straight, tall ringed irises, thin brows, pink lower lip, pointed chin, one clean shadow band.
