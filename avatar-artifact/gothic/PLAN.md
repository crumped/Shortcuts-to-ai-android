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

The picture is not in the repository, which is public. A new chat cannot see it: use this text, and say in the report that the judge did not see the picture.

- Head: heavy blunt fringe that ends just above the eyes, side locks to the jaw, black hair with a thin light ring; large ear shapes of dark cloth with a frilled red outer edge; a red ribbon over the hair, from a small bow in the middle down to the ears.
- Face: warm pale skin with soft red-brown shadow; large violet-red eyes with a thick upper lash that rises outwards; a tiny nose; a small knowing smile. When excited: wide open mouth, bright eyes.
- Boots: ankle height, dark crimson (about #8a1428, shadow #4f0c1a), not bright red. Folded cuff that stands off the leg, narrow ankle, long smooth instep, rounded long toe on a platform, tall block heel clearly apart from the sole, laces with a small bow at the front.
- Dress: charcoal and crimson, puffed sleeves, laced bodice, layered skirt gathered up at the sides over red frills, big bow at the back with two long pointed tails.
- Halberd: only named in the text of the sheet: "huge". The design is ours.
- Kept from the owner's rules: modest clothes, full dark tights, no bare thigh.

## Topics, in order

### 1. Face and fringe: IN WORK

Bar, each point scored 1 to 10:
1. Depth: at least three planes of skin can be told apart from the front, with hard edges that look drawn.
2. Eyes: the first thing one sees; lash, iris, pupil and light can be read at density 2.
3. Expression: each of the six can be named without its label; `fierce` looks dangerous, `calm` amused and sure of herself.
4. Angles: 30, 50, -50 and 82 degrees are as good as the front; no cut eye, no loose pixels.
5. Fringe: heavy, blunt, a few unequal locks, light that follows the head.
6. Mouth and nose: right size, no smudge at density 2.

Done on 30 December, not judged yet: shadows drawn by hand, new eyes, brows, half smile, open grin with a fang, expression `fierce`, finer pixels in both views (2 and 3 instead of 1.5).

Open, in this order:
- 50 degrees and more: the far eye is a thin strip cut by the edge of the face, with loose light pixels beside it; draw a true three-quarter eye (iris a narrow oval, lash passing the edge of the face) (tries 0/5).
- 82 degrees: the eye is still an oval seen from the front; draw it as a wedge open to the front. The face is one shadow tone there: light on forehead, nose and lip (tries 0/5).
- Forehead shadow is only a thin strip at density 2; try 1.5 times as deep, with two longer points (tries 0/5).
- `smile` and `fierce` are too alike: smile with softer, half closed eyes and a closed or small mouth; fierce with the lid cutting the top of the iris (tries 0/5).
- `calm`: the half smile reads as a flat line at density 2 (tries 0/5).
- Fringe: the locks are too even; the light ring is broken into small dashes, make it two or three larger pieces with a jagged lower edge (tries 0/5).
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

Seen so far: loose dark pixels under the hem from the hair ends; the back hair is one black slab beside the waist from the front; the loose strands look like wires; the tie reads as a leaf.

### 6. Light and scene

Bar: she stands out from the background at a glance; one mood; nothing costs speed on a phone.

Dark scene with a red moon, crimson light along the edge away from the main light, embers, dust under the feet, wind. Take care: black hair and dress need a lighter edge on a dark ground.

## Notes for every topic

- Speed: the finer pixels draw about 1.8 times as many pixels as before. Only the owner can tell how it runs on a real phone; the button "Fine" switches back.
- What helped so far: decide shadows by hand in the paint, instead of leaving them to the light on the shape; few hard tones; a red-brown shadow for skin instead of grey.
- What did not: a band of white teeth (melts into the skin; one fang on a dark mouth reads better); many even lines in the fringe (looks like a comb).

## Rounds

- 30 December: first pass on topic 1, by the owner's chat. Not judged.
