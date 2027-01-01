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
- The scene: `SCENE=1` before `tools/pictures.js` draws the moon, floor and dust as on the page (density 2, scale 1); without it the plain violet ground for a close look.
- Checks: `node tools/check-next.js OUTDIR $PWD/gothic`, `node tools/check-look.js OUTDIR $PWD/gothic`. The goals check-look.js prints for heads tall and hair tones belong to the other avatar.
- Page to update after a kept round: "Gothic halberd avatar", slug `fc21dabf-fffc-476b-80fb-166b948b8fa2`, private to the owner: index.html, engine.js, character.js, moves.js, scene.js of this folder.

- The move `follow` with the finger drawn in: `node tools/follow.js OUT.png "105,60;-105,250;-,4" COLS SCALE DENSITY`; `CHECK=1` measures bones, feet, edges and jumps instead. Pictures of other tools show `follow` without a finger.

## What the reference shows

**Read `REFERENCE.md`, the parts for the phase at hand.** It was written from two better pictures, with colours and sizes. It also goes to the judge.

**The pictures** are on the page "Avatar references", private to the owner, slug `da148bc4-86b5-44f3-9a53-5cac957982e4`: `front.png` (front, pose), `sheet.png` (front, side, four heads), `face.png` and `boots.png` (enlarged). Get only those the phase needs: load `mcp__claude-artifacts__read_file` with ToolSearch, call it with slug and `paths`, and give the judge the saved files (each comes with its path). The judge compares with the picture; where text and picture differ, the picture wins, except for the owner's rule of modest clothes. Never copy these pictures, or parts of them, into the repository or another page. If they cannot be read, use the text and say so in the report.

## What the whole figure shows (31 December, beside the pictures)

From far away the face is fine. What gives her away as a simple doll is below the neck: the skirt is a smooth bell with an even band; the bow behind her is two small balls; the legs are thick straight columns that go into boots like rubber boots; the red is too bright; she stands stiff and straight; the axe is a grey blob. Whole figure, first judgement by the owner's chat, not by a judge: about 5 of 10.

## Phases, in order

### Queue from the owner, 1 January 2027: NEXT, in this order, before everything else

The owner: "I don't like the white dots in the open mouths. 2. The stand should be more natural pose. 3. The follow should move more body so the avatar can better follow the finger." One task a round; the first is small, so that round also does the second. Mark each as done here; only the owner can say it is good.

**A. No white dots in open mouths.** (done in round 46, waits for the owner's word)
- The dots are the fangs (`mat = WHITE` in the mouths of the face paint: `smile` and `fierce`, from the front, turned, from the side). Take them all out, in every mood, `sing` and angle, at density 2 and 3. Do not make them smaller and do not put a row of teeth there instead.
- The mouth then lives from its shape: dark red inside, pink tongue, for `fierce` a slanted snarl with one corner up and a lower lip. `smile` and `fierce` must still be told apart without labels.
- Check: no pixel of the colours of WHITE or SHINE below the nose in any mood at 0, 35, 50, -50, 82 and 90 degrees, also in `clap`, `dance`, `slash`, `twirl`, `land`. FACE.md stays closed otherwise; its older advice to draw a fang no longer holds.

**B. `stand`: a natural pose.** (done in round 46, waits for the owner's word)
- Before round 46: both arms held off the body like a doll, hands spread, legs parallel and straight, both feet flat, hardly any movement.
- Wanted: weight on one leg with the hip out to that side, the other knee loose and its foot a little forward and turned out; shoulders tilted against the hip; arms hang relaxed with bent elbows, each one different (for example one hand light on the skirt or holding the other wrist in front, the other loose), soft fingers; head a little tilted. Sure of herself and calm, not a model on a stage. Clearly another pose than `halberd` and `guard`.
- Alive: breathing seen in chest and shoulders, every 6 to 10 s a slow shift of the weight to the other leg or a small gesture (a look aside, a hand through a strand of hair), soft in and out, never the same rhythm. Feet do not slide, hands do not go through skirt or hair.
- `HANG_ARM` is used by other moves too: give `stand` its own arms. Look at 0, 50, 90 and 180 degrees and at the change from and to other moves.

**C. `follow`: the whole body follows the finger.** (done in round 47, waits for the owner's word)
- Before round 47: only the head turns; the body turns by about half of it, the feet stay, arms hang stiffly, up and down moves the head by 16 degrees at most.
- Wanted, in this order of time: eyes at once, head 0.1 s later, then chest and shoulders, then hips, at last the feet. Finger far to the side: the chest turns with it, the weight goes to that leg, she leans towards it, and beyond about 45 degrees she takes a real small step to turn, with one foot after the other. Finger high: she stretches, chin and chest up, on tiptoe at the very top. Finger low: she bends forward and goes into the knees. Finger near her: she leans back a little or looks down at it.
- The arm on the side of the finger reaches out for it a little, the hand towards the finger; the other arm balances. When the finger rests she settles; when it moves fast she is a little late and swings over softly; hair and ribbons late.
- Finger gone: she waits a moment, looks about, goes back to `stand`. The change must not jump.
- Checks: finger at the eight edges and corners and in the middle, a slow circle and a quick left-right; feet do not slide except in a step, bones keep their length, nothing leaves the picture, face never turns away from the finger. Works with mouse and touch on a phone (`check-next.js` has the test of the pointer; extend it). For the judge: pictures with the finger drawn in, question "does her whole body go for the finger?"

### 11. NEXT, second and last round: the back bow and the long hair together

Read the owner's notes first. Round 50 opened the whole bow across the view from behind (`open_` in the bow) and drew the hair together over the knot; it won clearly. Left for the second round: the faults under Rounds, 50, first the side view (250 to 270) and the near tail in the turn; then the long hair as a smooth, heavy mass with few fine strands (the judge's next weakest part). Then close the phase.

### Closed

- Phase 10, long hair: closed after 3 rounds (45, 48, 49). Left: see Rounds, 48 and 49.
- Phase 9, skirt and back bow from the side: closed after 2 rounds (43, 44). Left: see Rounds, 43 and 44.
- Phase 8, long hair at speed: closed after 2 rounds (41, 42), the fifth try won. Left: see Rounds, 42.
- Phase 7, more attack, and scene: closed after 4 rounds (37 to 40). Left: see Rounds, 37 to 40.
- Phase 6, quality of what is there (hands, side views, attack, hair and cloth): closed after one round for each part (33 to 36). The bar (a judge finds nothing physically wrong) is not reached; left: see Rounds, 33 to 36. From this phase stays: look at a move in steps of 0.1 s, whole and zoomed, before changing anything, and run `node tools/check-grip.js` (both hands on the shaft, shaft never through the trunk) before every commit.
- Phase 1, skirt, bow and red: closed after 2 rounds (22, 23), the judge no longer names it as the weakest. Left: see Rounds, 23.
- Phase 2, legs and boots: closed after 2 rounds (24, 25). Left: see Rounds, 24 and 25.
- Phase 3, halberd and stance: closed after 2 rounds (26, 27). Left: see Rounds, 27.
- Phase 4, upper body and headdress: closed after 2 rounds (28, 29). Left: see Rounds, 29.
- Phase 5, long hair: closed after 2 rounds (30, 31). Left: see Rounds, 31.
- Face and fringe: best so far, see `FACE.md`. Do not read it without need.

## Notes for every phase

- Speed: the finer pixels draw about 1.8 times as many pixels as before. Only the owner can tell how it runs on a real phone; the button "Fine" switches back.
- What helped so far: decide shadows by hand in the paint, instead of leaving them to the light on the shape; few hard tones; a red-brown shadow for skin instead of grey.
- Skin in the face now has one light tone and one shadow; the four steps of before looked like patches when she turned.
- What did not: a band of white teeth (melts into the skin; no white at all in a mouth, says the owner); many even lines in the fringe (looks like a comb).

## Rounds

- 1 January 2027, round 49, phase 10 third and last round, **kept**: standing, the seven locks close to three broad ends of unequal length (`ENDS`, `calm_`), one soft outline that falls to one side; at speed they part as before. Judge, names hidden: won, obvious at 180, 145 and 90 degrees; whole figure 7 (6.5); lower edge standing 6 (4), outline from 180 6 (4.5), from 90 7.5 (5), from 50 6.5 (6), in the turn 7 (7), believable 6.5 (5). Weakest part now: still the lower third of the back hair, lopsided.
- Correction after the judging, checked but not judged again: right ends 11 and middle 5 units lower, left 2 lower, so the edge steps less.
- Left (tries 0/5 each): red bow loop through the hair (`stand` 2 at 225, `turn` 4.47, 5.09; next phase); one heavy leaf-shaped point (`stand` 2 at 145; split into 3 uneven tips 10 to 20 units deep); hair still a little short (6 to 8 units longer, to the calf); dark red slit between left and middle end (`stand` 2 at 180; bow tail further in); sliver of ear through the hair (`turn` 4.47, 5.09; cover it).
- Solved in the pictures: saw-tooth ends standing; lone right spike in `halberd` 2 at 180.
- Not looked at: a real phone; the hair moving, only stills.

- 1 January 2027, round 50, phase 11 first round, **kept**: from behind the bow opens across the view, a loop and a tail to each side, near loop over the skirt instead of through the hair; standing, the hair narrows over the knot. Judge, names hidden: won, obvious from behind, no difference from the front; whole figure 7 (6), bow standing 7 (3), bow and hair 7 (3), in the turn 7 (4), hair outline 7 (6), believable 6 (4). Weakest now: the layering of bow and hair from behind, then the hair as a smooth heavy mass.
- Correction after the judging, checked but not judged again: left loop longer and higher, right one shorter and lower, left tail swung out, loop roots taper and go under the hair (the vertical cut at `turn` 4.1 and 4.8).
- Left (tries 0/5 each): near tail starts on the hair with a hard step (`turn` 4.97, right; lift it later along its length, hair in front for 25 px more); only one narrow loop from the side, no strand over its root (`stand` 2 at 250); loop points at the viewer for a moment while the bow opens (`stand` 2 at 244; make it narrower there); left loop merges with the red frill (`stand` 2 at 225; 1 to 2 px dark edge); small red spot of the upper loop at the waist (`stand` 2 at 250; push it in).
- Solved in the pictures: red loop through the hair (225; `turn` 4.47, 5.09), red spot in the hair (`turn` 4.1). Still open from 48 and 49: thin outer ends, leaf-shaped point at 145, hair a little short, sliver of ear.
- Not looked at: a real phone; the bow opening in motion, only stills.
