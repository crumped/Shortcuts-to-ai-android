# Pixel avatar

A full-body character in 2D pixel art, on a plain background, as a web page that opens in the Claude app or a browser. No AI is called from the page. The design follows a reference picture.

An earlier version was a 3D model. It could turn all the way round, but the hair and face looked stiff, so it was replaced. It is still in the git history.

## Functions

| Function | Details |
|---|---|
| Emotions | Calm, happy, wink, surprised, sad, angry, sleepy, with blinking |
| Moves | Rest (breathing, hair in the wind), wave, talk (mouth moves), walk, jump, dance |
| View | Drag to turn slightly, pinch or scroll to zoom, two fingers to move. Buttons for full body, face, zoom, turn and mirror |
| Look | Seven colours, including the background |
| Memory | Remembers your choices in that browser |

She cannot be seen from the side or back; each of those would be a separate drawing. With the system's "reduce motion" setting on, she stands still until you choose a move.

## Usage

Open the artifact in Claude. The black and gold bar opens Emotion, Move, View and Look; press the same button again to close its panel. To change her, ask Claude in words or send a picture; it edits `index.html` and updates the same link.

## How the drawing works

The picture is 200 x 260 pixels. Code draws each part (tails, legs, dress, arms, head) as curves, from back to front, straight into those pixels with a small set of colours. Each part gets a dark outline and can drop a shadow on the parts behind it. Eyes and mouths are small grids of letters, one letter per pixel. Limbs bend at joints, and turning shifts near parts more than far ones.

## Development

Everything is in `index.html`; there is no build step and no library. Only the button font needs internet.

| To change | Edit |
|---|---|
| Colours | `original`, `buildPalette` |
| Emotions | `eyes`, `mouths` and `looks`, then add the name to `moods` |
| Moves | `play`, then add the name to `moves` |
| Body, hair, clothes | `draw` |

Workflow:

1. Edit `index.html` and open it in a browser.
2. Compare it with the reference side by side. Check every emotion and move at phone and computer width.
3. Commit, then ask Claude to update the existing artifact.

Other code can control her with `avatar.mood('happy')` and `avatar.move('talk')`.
