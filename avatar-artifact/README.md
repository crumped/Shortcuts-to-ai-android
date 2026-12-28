# Pixel avatar

A full-body 3D character in a retro pixel-art style, as a web page that opens in the Claude app or a browser. No AI is called from the page.

## Functions

| Function | Details |
|---|---|
| View | One finger or drag turns, two fingers move, pinch or scroll zooms. Buttons do the same, jump to a close-up of the face and reset the view |
| Emotions | Calm, happy, wink, surprised, sad, angry, sleepy, with blinking |
| Moves | Rest, wave, talk (mouth moves), walk, jump, dance. Any emotion works with any move |
| Look | Four pixel sizes, two scenes, six colours |
| Memory | Remembers your choices in that browser |

With the system's "reduce motion" setting on, she stands still until you choose a move.

## Usage

Open the artifact in Claude. To change the character, ask Claude in words or send a picture; it edits `index.html` and publishes a new version at the same link.

The page needs internet the first time, to load its 3D library and font.

## How the look works

Smooth 3D shapes are drawn on a small canvas and enlarged without smoothing. Each surface has only four flat shades with a dotted edge between them, and every shape has a one-pixel dark outline. The face is a 48 x 48 pixel drawing; eyebrows are drawn separately because they show through the fringe.

## Development

Everything is in `index.html`; there is no build step.

| To change | Edit |
|---|---|
| Colours | `original` |
| Emotions | `eyes`, `looks` and `mouths`, then add the name to `moods` |
| Moves | `play`, then add the name to `moves` |
| Body, hair, clothes | The section "The figure" |
| Halo, ring, sky | The sections "Halo, wings..." and "Sky" |

Workflow:

1. Edit `index.html`.
2. Open it in a browser. Check every emotion and move, from the front, side and back, at phone and computer width.
3. Commit, then ask Claude to publish the file to the existing artifact.

Other code can control her with `avatar.mood('happy')` and `avatar.move('talk')`.
