# Plan: from "2001" to the look of the videos

HH = head height, from the top of the hood to the chin. Numbers were measured on frames of the owner's videos by a separate judge, to about 2 pixels. First score: **3.7 of 10**.

Why it looks dated: smooth tubes and even stripes that follow the mesh, soft shading nobody chose, mitten hands, upright poses. More pixels do not fix that. Better silhouettes, larger shapes and fewer tones do.

## 1. Improvements, in order

| No. | Part | Score | Target |
|---|---|---|---|
| 1 | Proportions | 4 | 5.5 to 5.8 heads tall (now 4.5); hem to sole 47% of the height |
| 2 | Twin tails, volume | 3 | widest 0.8 HH at half length, 2.8 HH long, narrow at the tie, no background between tail and head down to the shoulder |
| 3 | Pose | 3 | hip pushed out 0.2 to 0.25 HH and tilted 8 to 10 degrees, shoulders 5 to 8 the other way, head 6 to 10; gap between arm and waist at least 0.35 HH |
| 4 | Hands | 2 | 0.4 HH long, fingers 3 px wide with 1 px lines between; own shapes for hip, prayer, open |
| 5 | Fringe | 3 | 5 to 6 clumps of unequal width, at most 4 inner lines, one flat light patch, hem at 58 to 60% of HH, no spike over the nose |
| 6 | Eyes | 4 | 0.22 x 0.12 HH, straight heavy lid that rises slightly outwards, one highlight of 1 to 2 px |
| 7 | Face | 4 | skin #F9DED5, shadow #CBB1A7 under fringe and jaw, no blush at rest, small mouth, really open mouth when singing; expressions that differ in lids and head tilt too |
| 8 | Shading of black | 3 | exactly 3 cool tones (#18151B #1F1E22 #242228) and a highlight #444247 on at most 5%; no dither; hard planes |
| 9 | Hair ends and tones | 3 | 5 to 7 locks per tail, tips spread over 0.5 HH, two loose locks; tones #EEF0E6 #CDCAC9 #8E8A8E #4A464C at about 55/25/15/5% |
| 10 | Legs | 4 | knee 15 to 20% narrower than thigh, calf 10 to 15% wider than knee, dark knee notch, highlight broken at the knee |
| 11 | Boots | 3 | 0.9 HH tall, thick sole, heel notch, 3 to 4 lace marks, one glint, toes out 15 to 25 degrees |
| 12 | Dress | 4 | bust shadow, waist 60% of the hips, 4 to 6 diagonal folds, slits 0.25 to 0.3 HH |
| 13 | Veil and small things | 4 | rim 0.05 HH, 3 to 4 angled folds, shaded neckline, smaller and darker earrings |
| 14 | Side view | - | near tail split into locks, cheek and shoulder visible |
| 15 | Motion | - | strong key poses held on purpose, hair and cloth follow late |

The owner's rule: she stays modestly dressed, with full tights.

## 2. Checks

After every change:
1. Bones keep their length, feet stay put, no jumps between moves, nothing leaves the picture (`tools/check-next.js`).
2. The studio works on a computer and a phone screen (`tools/check-studio.js`).
3. Silhouette test: all black at a quarter of the size, the pose, both hands and the locks can still be read.
4. Measured proportions: heads tall, tail width, hem height, waist to hips, hand length, against the table above.
5. Tone count: 3 tones and a highlight on black; share of each hair tone.
6. Turning: 8 angles around, and the face at 45 degrees. No eye outside the face, no hole in the hair.
7. Flicker: pixels that change between two drawings of a still pose stay few.
8. Speed: time to place and draw one picture. On a real phone only the owner can check.
9. Judge: a separate agent sees reference, before and after without being told which is newer, scores the 15 parts and picks one. A change that does not win is not kept.

## 3. How such characters are made now

- **3D shown as 2D (Guilty Gear Xrd).** About 40,000 triangles per character according to one recap. Artists turn the normals by hand and paint a shadow threshold on the mesh, so shadow shapes are chosen, not calculated. The outline is a second, slightly larger mesh turned inside out. Few poses, held on purpose. [GDC talk](https://gdcvault.com/play/1022031/GuiltyGearXrd-s-Art-Style-The), [summary](https://www.neogaf.com/threads/guilty-gear-xrds-artstyle-gdc-talk.1026430/), [on normals](https://discussions.unity.com/t/guilty-gear-xrd-shader-test/650399)
- **3D shown as pixel art (Dead Cells).** Simple model, skeleton and key poses, drawn small without smoothing, saved with a normal map for light. [Article by the artist](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-)
- **Anime games (Genshin style).** The shadow on the face comes from a painted picture that says at which light angle each point goes dark, plus a colour ramp, a painted shine on the hair and a thin, even edge light. Known from fan rebuilds. [Rebuild](https://github.com/NoiRC256/URPSimpleGenshinShaders), [face shadows](https://sydianandrewchen.github.io/projects/3-stylized-facial-shadow-workflow)
- **Web avatars (VRM).** A standard for a humanoid skeleton, expressions, toon materials and springs for hair, with a library for the web. [Standard](https://vrm.dev/vrm1/), [library](https://github.com/pixiv/three-vrm)

What ours lacks: a real modelled mesh, chosen shadow shapes, designed hair locks, painted face shadows and strong poses.

## 4. Tools

| Tool | For | State |
|---|---|---|
| Blender 5.3 as a Python package | modelling, joining and smoothing meshes, normals, weights, export | tested here, works without a screen. Main choice |
| Our pixel step in `next/engine.js` | reducing 3D to pixel art | in use, stays |
| three.js with three-vrm | loading a finished model on the web | can be installed; only needed if we switch to the VRM standard |
| VRoid Studio | anime base model by hand, exports VRM | runs only on the owner's computer |
| Meshy, Tripo, Rodin, Hunyuan3D | a 3D draft from a picture | need an account and network access; [comparison](https://mint.gg/compare/meshy-vs-tripo-vs-rodin-vs-hunyuan3d). None was tested on anime characters |
| Aseprite or any pixel editor | painting eyes, hands, hair patterns by hand | optional, for the owner or an artist |

Recommended: build the parts in Blender by script, keep our pixel step, paint the shadow shapes and the face. No account and no cost for tools.

## 5. Stages

1. Silhouette: rows 1 to 4. 2. Head: rows 5 to 7. 3. Shading: rows 8 and 9. 4. Clothes and legs: rows 10 to 13. 5. Turning and motion: rows 14 and 15. Then the judge names the next weakest parts.
