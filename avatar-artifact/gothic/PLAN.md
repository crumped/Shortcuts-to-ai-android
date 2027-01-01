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

**C. `follow`: the whole body follows the finger.** (open, NEXT)
- Now (`lookStep`, `follow` in `moves.js`): only the head turns; the body turns by about half of it, the feet stay, arms hang stiffly, up and down moves the head by 16 degrees at most.
- Wanted, in this order of time: eyes at once, head 0.1 s later, then chest and shoulders, then hips, at last the feet. Finger far to the side: the chest turns with it, the weight goes to that leg, she leans towards it, and beyond about 45 degrees she takes a real small step to turn, with one foot after the other. Finger high: she stretches, chin and chest up, on tiptoe at the very top. Finger low: she bends forward and goes into the knees. Finger near her: she leans back a little or looks down at it.
- The arm on the side of the finger reaches out for it a little, the hand towards the finger; the other arm balances. When the finger rests she settles; when it moves fast she is a little late and swings over softly; hair and ribbons late.
- Finger gone: she waits a moment, looks about, goes back to `stand`. The change must not jump.
- Checks: finger at the eight edges and corners and in the middle, a slow circle and a quick left-right; feet do not slide except in a step, bones keep their length, nothing leaves the picture, face never turns away from the finger. Works with mouse and touch on a phone (`check-next.js` has the test of the pointer; extend it). For the judge: pictures with the finger drawn in, question "does her whole body go for the finger?"

### 10. After the queue: long hair, its outline, second and last round

Read the owner's notes first. Without an answer: the rest of round 45 below, above all the blunt strand, the red specks and how bow and hair lie on each other at speed (the judge's weakest part). Look at it moving, in steps of 0.05 s. Then close the phase and choose the next from what the judge calls the weakest part.

### Closed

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

- 1 January 2027, round 45, phase 10 first round, **kept**: standing, the long hair falls in one soft S and its ends fan out (`sway`, works in the picture: seen from behind, left and right are swapped against the model); at speed it leaves the back in one long sweep (`low` and the lift in `trail` reach further down), and the near bow loop lies on it in turns too (`before`). Judge, names hidden: won, slight at first glance (front unchanged), clear from behind and in turns; whole figure 7.5 against 7; hair standing 8 (6), at speed 7 (5), believable 6.5 (5.5), bow standing 7.5 (7.5), bow at speed 6 (6.5), silhouette 7.5 (6.5), attack 7.5 (7.5).
- Correction after the judging, checked but not judged again: far loop lower and smaller at speed (its red pierced the hair in `turn` 4.1, 4.5, 5.1, `spin` 2.6; gone in the pictures), ends fan out a quarter less.
- Left (tries 0/5 each unless noted): strand ends blunt, about 20 px wide, over the red bow tail (`turn` 5.25, left; 25 px longer, to a point; perhaps a front lock or cut by the skirt); two red specks in the hair at mid-back (`turn` 4.2; close the gap between the strands); right outer strand still stands off as a lone spike (`halberd` 2 at 180; tries 1/5: fan smaller; 15 px further in); back still fairly straight at the left edge (`stand` 2 at 180); hair smooth and broad over the shoulders in `turn` 4.2 and 4.97, like a cloak.
- Solved: stiff column from behind; sharp shoulder at speed (rounds 42 and 44). Still open from round 44: no knot, loop a narrow leaf at -135, far loop missing at 135, and the rest listed in 43.
- Not looked at: a real phone; the hair moving, only stills 0.05 to 0.15 s apart.

- 1 January 2027, round 46, the owner's queue A and B, **kept**: all fangs out of `smile` and `fierce`; `fierce` has more slant, a tongue and a lower lip. `stand` new (`standAt`, timetable `REST`): weight on one leg, hip out, other foot forward, one hand on the skirt, the other arm hanging; she shifts her weight by a small step, looks aside, strokes a strand of hair, at uneven gaps over 76 s. Judge, names hidden: won, obvious; whole figure 7 against 7, natural stand 7 (4), arms 6 (4), legs 7 (4), life 6 (2), 50, 90 and 180 degrees 7, 6, 6 (6, 6, 6), smile 8 (5), fierce 8 (5).
- Correction after the judging, checked but not judged again: hand lower on the skirt, free foot further forward, more weight shifts, head tilted more, hanging arm further out and swaying a little. White below the nose was counted in all moods at 0, 35, 50, -50, 82 and 90 degrees: only the tear of `sad` at 90 is left; the counts in `slash`, `twirl` and `land` are the whites of the eyes of the tilted head (looked at).
- Left in `stand` (tries 0/5 each unless noted): far hand floats beside the skirt (`stand` 2 at 50; tries 1/5: lower and nearer); fingers of the hanging hand merge (`stand` 2; part two of them); from the other leg the free leg reads less clearly from the front (`stand` 16; tries 1/5: foot further out); the hand at the hair is beside the strand, not in it (`stand` 19.9); changing to `guard`, the axe grows across her face for two drawings (0.3 s after the change; grow it after the hand has reached its place).
- `follow` still has the old doll arms (`HANG_ARM`), so the change from `stand` to `follow` shows two different ways of standing: task C.
- Not looked at: a real phone; the movement, only stills 0.2 to 0.35 s apart.
