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

### 6. Quality of what is there: NEXT

The owner, 31 December: "The face is flat looking from the side. The smile needs rework too. The slash is incorrect if you look at the right hand. The quality needs improvement, prioritize it." So no new move and no scene until this phase is closed.
Done in the owner's chat the same day: line of the face from the side by the sheet (`PROFILE`, now how far out at each height), wider eye with skin before it, side lock further back; new laugh for `smile`; `slash` with both hands on the shaft, in front of her all the time.

One round each, in this order. **Look at every move in steps of 0.1 s, whole and zoomed on the hands (`"-62,20,124,110" 1.5 2`), before you change anything**, and write down each fault that an owner would see; then mend all of them for that part:
1. Hands and arms in every move: hands that go through the body, skirt or weapon, hidden or missing hands, stiff fingers (`clap`, `dance`, `spin`, `turn`, `pray`), elbows that bend the wrong way.
2. Her side and half-turned views in motion: `turn`, `spin`, `dance`, `follow`: face, side lock and headdress must hold together; compare with the side heads of `sheet.png`.
3. `slash` and `halberd`: weight and timing (heavier wind-up, body leads and weapon follows, feet do not slide), smear shape, hair and ribbons late.
4. Hair and cloth in motion: no sharp corners, no loose pixels, nothing cuts through anything.
Bar: the judge is asked only "what is wrong here?" for the frames of each move and finds nothing that is anatomically or physically wrong. New check, before every commit: `node tools/check-grip.js` (both hands on the shaft, shaft never through the trunk).

### 7. More attack, and scene

- `twirl`, then `land`, one per round: a clear preparation, one or two drawings of blur, a stop of 2 to 4 drawings, slow recovery; checked like phase 6.
- Scene: dark ground with a red moon, crimson light along her edge away from the main light, embers, dust under the feet. Black hair and dress need a lighter edge there. Phones must stay fast.

### Closed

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
- What did not: a band of white teeth (melts into the skin; one fang on a dark mouth reads better); many even lines in the fringe (looks like a comb).

## Rounds

- 30 and 31 December, 13 rounds on the face: see `FACE.md`. Lesson: from 5.3 to about 7.3, most of it in the first two rounds with the pictures; after that the scores went up and down with the judge, and in the Body view nothing changed.
- 31 December, round 22, phase 1 rebuilt whole: outer skirt from four separate folds a side, frill, narrow skirt, zigzag at the waist, bow of flat loops, tails, crimson. Won clearly at first glance, whole figure 6 against 3.5.
- Correction after the judging, not judged again: front edges tucked under (they stood off like loose rags), widest at half height, deeper behind.
- Seen on the way, for phase 4: the upper body is now the weakest part after the skirt from the side.
- 31 December, round 23, phase 1 second round: skirt edge with hard corners (`EDGE`), gathered high at the hips, frill in large waves, a red skirt under it (`under`), bow loops with depth, broader tails. Won clearly at first glance, whole figure 7 against 6; skirt 7 front, 6.5 side, back and turn (before 5, 4, 6, 5).
- Correction after the judging, checked but not judged again: front opened wider so the red points start near the waist, fewer and broader folds.
- Left in phase 1, only if a later round touches it (tries 0/5 each): frill, under skirt and bow melt into one red mass from the side (`stand` 2 at 90; darker under skirt); far front panel is a thin strip with loose pixels (`stand` 2 at 50); upper bow loops are small red triangles beside the hair from behind, a red fleck in `turn` 4.47 and 5.09 (show 15 px or hide them); far frill a dark ragged flap in `turn` 4.47; near tail still a thin spike there (tries 1/5: turned 40 degrees outwards, not enough).
- For phase 4, the judge's weakest part now: chest a small red blob instead of a broad yoke with a long pointed tie, white lacing instead of red crosses on white, sleeves without a clear puff, head band a thin arc.
- 31 December, round 24, phase 2 first round: slim tapering legs with one long light; boots new (V notch, crossed ribbon, platform, arch, heel, own crimson). Won clearly at first glance, whole figure 7 against 6; legs 7 (4), boots front 6 (3), side 6 (4), back 5 (4), apart side by side 5 (4).
- Correction after the judging, checked but not judged again: dark thigh band removed (read as a stocking top, against the owner's rule), ankle and heel narrower, cuff higher behind, the far boot one step darker where both overlap.
- Left in phase 2 (tries 0/5 each): from the front the upper flares like a tent and the platform is a box (`stand` 2; foot 2:1 long to wide, rounder toe); heel from behind plain (`stand` 2 at 180; show the darker sole on both sides); far boot still largely hidden at 90; the far boot turns dark in one step when she turns or dances (switch at 13 units apart), look for a visible blink; loose dark pixels beside the cuff points (`halberd` 2, `dance` 3.4).
- For phase 4, again the judge's weakest part: bodice with white laces on black instead of a white panel with red crosses. Ears are thin sticks from the side.
- 31 December, round 25, phase 2 second round: the feet are seen a little from above (`TILT` in `place`: what points to the viewer sinks), so the toe is round and long from the front and the heel stands free from behind; one foot further forward in `stand` and `halberd`; thinner ribbon; the shadow of the near boot climbs up the far one instead of a switch. Won clearly at first glance, whole figure 7.5 against 6.5; boots front 7.5 (4), side 7.5 (6), back 7 (4), apart 6 (5).
- Correction after the judging, checked but not judged again: TILT .36 to .27 (the lowest edge moved about 10 px in the turn), ankle narrower, V notch deeper, far boot darkens earlier.
- Left in phase 2 (tries 0/5 each unless noted): boots merge into one red mass at 45 to 50 degrees and in `turn` 3.98 and 4.47 (tries 1/5: darkening earlier leaves the overlap; feet further apart); the lowest edge still moves a little in the turn, watch it moving; heel of the turned out foot ends above the toe at 90 (`stand` 2; lengthen it 2 units); shins stiff and thick; a tiny ribbon loop stands off the ankle at 90; soles from behind in `spin` 2.4 are two plain squares.
- For phase 3: keep the feet of the new pose at least 12 units apart in depth, that is what separates the boots from the side.
- 31 December, round 26, phase 3 first round: new weapon (`plate`, `rod`; blade curves `bladeIn`, `bladeOut` in the shapes and again in the paint of `steel`: change both), new material `shaft`; `carry` 1 lays it through the left hand and behind the neck, 0 is upright in the right hand (`guard`, the old pose). Won clearly at first glance, whole figure 7.5 against 4; weapon 8 (2), silhouette 8.5 (4), free arm 7.5 (4), stance 6 (4), hand 6.5 (4), 50, 90 and 180 degrees 6, 6, 6.5 (3, 3, 4).
- Correction after the judging, checked but not judged again: feet from 27 to 21 units apart, one knee bent. In a pose with the hip tilted, lower the body with `y` and raise the feet by as much, or the foot slips.
- Left in phase 3, all in `halberd` 2 (tries 0/5 each unless noted): legs still stiff, soft hip shift missing (tries 1/5: feet closer; push the hip 3 units further over the standing leg, turn the free knee inwards); hand on the shaft a small pale lump (20% larger, four fingers of 3 px, thumb below); at 50 the blade hides behind the ear (`HEAD_AT` further out, or `neck` less far back); at 180 the shaft stops dead in the hair (strands over its last 15 px, or lay it in front of all hair).
- Seen on the way: the change from a move without the weapon lets it appear at once, half way (`halberd` over .5); watch it moving. The bow has a dead straight upright edge on the right (`halberd` 2, phase 1). In `guard` the hook covers part of the sleeve (tries 0/5).
- 31 December, round 27, phase 3 second round: weight on the right leg of the screen, the other knee bent and its heel lifted; elbow under the hand, fingers over the shaft; all hands 13% larger (`HAND`); shaft through the hair (`neck` -7.5); the weapon grows out of the hand (`show`), looked at moving. Won clearly at first glance, whole figure 7 against 5.5; weapon 8 (7), silhouette 8 (6.5), stance 6.5 (5), hand 7 (5.5), free arm 6.5 (6.5), 50, 90 and 180 degrees 6.5, 5.5, 7 (5, 6, 6), guard 7 (6.5).
- Correction after the judging, checked but not judged again: bent leg calmer and closer, grip hand lower and off the chin, free hand level. An arm whose `pole` points along the line from shoulder to hand flips its elbow: keep them well apart.
- Left in phase 3, only if a later round touches it (tries 0/5 each unless noted): boots overlap again at 90 (`halberd` 2; tries 1/5: 13 units apart in depth) and a one pixel hole shows between the knees there; at 50 a third of the blade still hides behind the ear (tries 1/5: shaft less far back; the narrower ears of phase 4 may solve it); the point is 2 to 3 units from the picture edge, so `HEAD_AT` cannot grow; fingers a little spindly in `clap` 2.4; in `guard` the hook still covers a little of the sleeve (tries 1/5: arm 5 units out).
- The bow has a dead straight upright edge on the right (`halberd` 2, phase 1; tries 0/5).
- 31 December, round 28, phase 4 first round: bodice painted new (yoke, bands, tie with chevron, white panel, two crosses), round puff with band and frill (`cuff`), glove over the back of the hand, broad ears with depth and pleated frill, flat bow, ribbon bands (`band`, a sheet laid on the hair), small bows from one builder (`tie`). Won clearly at first glance, whole figure 7 against 5; bodice 7 (3), sleeves 8 (4), gloves 6.5 (3), headdress 8 (4), 50, 90 and 180 degrees 7, 6.5, 7 (5, 4, 6), turn 7 (5).
- Correction after the judging, checked but not judged again: glove and frill shorter so the elbow shows, crosses nearly square, tie longer, head bands narrower.
- Left in phase 4 (tries 0/5 each unless noted): tie still a broad blob, its chevron hardly shows (`stand` 2; tries 1/5: longer point); red and dark threads at the far glove and before the waist (`stand` 2 at 50 and 90; the bow at the wrist, make it 2 px or leave it out on the far arm); head band from the side a wedge that does not reach the bow (`stand` 2 at 90; tries 1/5: narrower); a loose red edge of the far band at 50 and in `dance` 3.4; loose skin pixels beside the far hand (`dance` 3.4); ear frill thin from the front; the hair in front of the shoulders hides the yoke (phase 5).
- For phase 5, seen on the way: loose strands are wires, long hair from behind one flat slab, light band there a thin broken line.
- 31 December, round 29, phase 4 second round: ears turned 33 degrees, so they have width from the side; longer frill; head bands of even width laid along a line on the hair; long tie with chevron, white panel to two points, larger crosses, glove flared at the elbow, waist zigzag close to the skirt. Won, whole figure 7 against 6.5: obvious from the side, but from the front the judge had to search, so the step was too small there. Bodice 6.5 (5.5), sleeves 6.5 (6.5), gloves 6.5 (5.5), headdress front 7.5 (7), side 7 (3.5), 50, 90 and 180 degrees 6.5, 6, 6.5 (6, 4.5, 6.5), turn 6.5 (5.5).
- Correction after the judging, checked but not judged again: tie broader and one red, points of the panel longer, ears turned back from 40 to 33 degrees.
- Left in phase 4, only if a later round touches it (tries 0/5 each unless noted): bodice short and crowded beside the wide skirt, the judge's weakest part (`stand` 2; lower the waist 3 to 4 units, skirt less wide at the top); far ear thin and without frill at 50 (`stand` 2, `dance` 3.4; tries 1/5: turned back 7 degrees; give it its own frill); white panel at 50 a thin crooked strip (`stand` 2); a few dark spikes at the far waist at 50 and the wrist at 90 (`stand` 2; tries 1/5: zigzag closer to the skirt).
- For phase 5, seen by the judge: in `turn` 4.47 a loose strand runs over cheek and shoulder as a hard line; move it 10 to 15 px back at this angle (tries 0/5). Second weakest part from the side: skirt and back bow one red mass (phase 1, listed there).
- 31 December, round 30, phase 5 first round: seven pointed locks over a shorter hood (`LOCKS`, material `lock`, `trail` moves both), one light band behind, front locks outside the red bands with a curl at the waist (`panels`), one broad ribbon a side (`HANG`, `THICK`). Won clearly from all sides, from the front on a second look; whole figure 7.5 against 5.5; behind 8 (4), front locks 7 (5), ribbons 6 (4), light 7 (4), 50, 90 and 180 degrees 7, 8, 8 (4, 4, 4), turn 7.5 (4).
- Correction after the judging, checked but not judged again: ribbon ends thicker, shoulder step of the hair softer, front locks taper, locks wider at speed so no skirt shows between them.
- Left in phase 5 (tries 0/5 each unless noted): ribbon ends still needles standing off in `turn` 4.47 and 5.17 and `dance` 3.4 (tries 1/5: thicker ends; the flat side turns away, so turn the ribbon to the viewer or make its end round); little hair beside the waist from the front, a lone spike between the legs (`stand` 2; outer locks 10 to 15 px further out, middle lock shorter or broader); mane from behind still bulges a little like a barrel (`stand` 2 at 180, tries 1/5: later, smaller step; let the ends stay as wide as the hips); curls of the front locks blunt and over the red side bow (`stand` 2, tries 1/5: taper).
- Seen on the way: one or two red specks of the upper bow loops still show through the hair (`stand` 2 at 180, tries 1/5: locks further out; hide the loops when seen from behind); in `turn` 4.47 a front lock still runs over cheek and shoulder and its curl floats as a hook (tries 1/5: path moved outwards; drag it back with the speed). Drawing one pose costs about 1 to 2 ms more than before here; only the owner can tell on a phone.
- 31 December, round 31, phase 5 second round: the locks swing outwards (`far` in `LOCKS`; the old term `deg*.16` pulled them inwards, that was the barrel), ribbons broader and always flat to the viewer (`tube` takes one side vector per ring now), front locks drag back with the speed. Won, obvious with the halberd and at 180 degrees, slight at 50 and 90; whole figure 7.5 against 6.5; behind 7.5 (6), from the front 7.5 (5.5), ribbons 7 (6), front locks 6 (6), 50/90/180 degrees 7 (6), turn 7 (6).
- Correction after the judging, checked but not judged again: middle locks longer, outer ones 5 units further in, finer points on locks and ribbons, front locks wider with more curl.
- Left in phase 5, only if a later round touches it (tries 0/5 each unless noted): hair covers most of the left bow loop from behind (`stand` 2 at 180; the judge's weakest part is this lower back; tries 1/5: outer locks further in; make the bow wider instead, phase 1); a thin ribbon end at the left edge in `turn` 5.17 and at the right in 4.47 (tries 2/5: thicker, flat to the viewer; the last two nodes fly off, hold them closer); locks join into one broad wing in `turn` 4.25 and `spin` 2.4 (tries 1/5: narrower ends); front locks still read as strings on the dark bodice (`stand` 2; tries 2/5: wider; lighter edge); skirt shows between the locks in `spin` 2.4.
- Seen on the way: a still pose changes 1.6% of its pixels between two drawings (1.1% before round 31), probably the locks that now show beside the skirt; watch it moving (tries 0/5).
- 31 December, round 32, phase 6, move `slash` new. Weapon in both hands: `wield` 1 with `weapon` (`swing(angle, at)`: `at` is the middle between the hands in the space of the chest), the hands follow the shaft by themselves (`state.grip`: distance to it, about 1.4 is right, more means out of reach); `past` draws the smear. Won at first glance against only holding the weapon, impressive 7.5 against 5.5, close to the reference 7 against 8 (the carry is the pose of the picture); wind-up 6, blow 7.5, stop 7, way back 6, hands 6.5, stance 7, silhouette 6.5, angles 6. The judge had stills, not movement, and could not be blind to which one attacks.
- Correction after the judging, checked but not judged again: axe higher in the wind-up, feet wider, smear shorter and behind her, front foot away from the blade, way back further from the face. Stills of the other moves are the same pixel for pixel. `check-next.js` tests `slash` too; its head may move 18 per drawing (13 measured) instead of 9, because she lunges.
- Left in `slash` (tries 0/5 each unless noted): stop without impact, edge about 30 units above the floor (1.65 s; tries 1/5: lower, but then the front leg hid the blade and a hand came off the shaft; dust or a mark on the floor with the scene); blade over the face at 1.31 and about 2.8 s (tries 1/5: path further left at 2.6 s; turn the head away or lift the blade above the ears); hold perhaps one or two drawings too long (1.45 to 1.7 s); front forearm a pale stub in the wind-up (1.15 s; elbow higher); shaft end hidden behind the hair at the stop; from behind the blade is hidden at the stop; mouth more open and wilder than the calm smirk of the picture; a loose ribbon has a hard corner at 1.65 s.
- Changes `halberd` to `slash`, `stand` to `slash` and back looked at drawing by drawing: clean. The speed on a phone is not known.
- 31 December, owner's chat: side view of the face, laugh and `slash` rebuilt after the owner's criticism. In the old `slash` the shaft ran through the trunk (1.3 from its middle) and hid her right hand; now 14 at least. All checks pass; not judged by a separate judge. Left: in the drawing at 1.34 s the blade hides half her face.
