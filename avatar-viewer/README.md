# Avatar Viewer (plan)

An offline Android app that shows a 3D pixel-art avatar, meaning a figure built from small coloured cubes (voxels). It opens your avatar at start and lets you turn, move and zoom it.

**Status: plan only. Nothing here is built yet.**

## Functions

### Version 1: viewer

| Function | Details |
|---|---|
| Opens at start | Shows the last avatar used, or a built-in one the first time |
| Turn, move, zoom | One finger turns, two fingers move, pinch zooms |
| Reset | Double tap or a button returns to the starting view |
| Import | From the file picker, or by sharing a file to the app |
| File types | `.glb` (standard 3D format) and `avatar.json` (described below) |
| Library | Lists imported avatars; switch, rename, delete |
| Bad files | Shows what is wrong and keeps the current avatar. If a file crashes the app, the next start uses the built-in avatar |
| Privacy | No internet permission. Files stay on the phone |

### Version 2: simple creator, no AI

| Function | Details |
|---|---|
| Picture to figure | Pick a picture; the app reduces it to a small grid with few colours and gives it thickness, like a pixel-art badge. It does not invent a back or sides |
| Recolour | Change a palette colour, for example hair or shirt |
| Export | Save or share as `.glb` |

### Version 3: movement

- Idle movement, such as breathing and blinking, using the separate body parts
- Save a picture of the avatar

Not planned: a full cube-by-cube editor (Blockbench and similar tools do this well), online accounts or AI calls.

## Usage

1. Make an avatar in one of these ways:
   - **With Claude, using your normal plan:** in the Claude app, attach a reference picture and the format description, ask for an `avatar.json`, and save the file.
   - **With 3D software:** make it in Blender, Blockbench or an image-to-3D service, and export `.glb`.
   - **On the phone (version 2):** pick a picture.
2. Share the file to Avatar Viewer, or tap **Import**.
3. It opens now and every time you start the app.

Expect recognisable hair, clothes and colours from a picture, not a close likeness.

## The avatar.json format (draft)

A list of coloured boxes, easy for Claude to write and for people to edit.

```json
{
  "version": 1,
  "name": "Robot",
  "palette": { "metal": "#8FA3B0", "eye": "#33E1FF" },
  "parts": [
    { "name": "head", "boxes": [
      { "from": [4, 20, 4], "size": [8, 8, 8], "color": "metal" },
      { "from": [6, 24, 11], "size": [1, 1, 1], "color": "eye" }
    ] }
  ]
}
```

- Positions are whole numbers. `x` goes right, `y` up and `z` towards the viewer.
- A later box replaces an earlier one where they overlap.
- Suggested size: about 32 x 48 x 32. Limit: 96 in each direction.
- Suggested parts: `head`, `body`, `arm_left`, `arm_right`, `leg_left`, `leg_right`. Separate parts allow movement in version 3.

The app converts this to `.glb` when importing, so there is only one format to display.

## Technical plan

| Part | Choice | Reason |
|---|---|---|
| Language and screens | Kotlin, Jetpack Compose | Standard for new Android apps |
| 3D display | [SceneView](https://github.com/sceneview/sceneview) 4.85.0, Apache-2.0 | Loads `.glb`; turn, move, zoom and animated reset are built in |
| Android | Minimum 12 (API 31), target 17 (API 37) | Same as the widget |

Two modules:

- `voxel`: reads and checks `avatar.json`, joins cubes into larger surfaces, writes `.glb`. Plain Kotlin, so it is tested on a computer without a phone.
- `app`: screens, library, import.

### Known risks

- SceneView adds internet permission by default. We remove it in the manifest and check the built app.
- 3D libraries make the app much larger than the widget.
- A damaged `.glb` can crash the 3D engine itself, which normal error handling cannot catch. The app records that it is loading a file and skips that file if it did not finish.
- Android 17 ignores a portrait lock on large screens, so the layout must resize.

## Development

### Order of work

| Step | Result | Done when |
|---|---|---|
| 1. Format and converter | `voxel` module and a command: `avatar.json` in, `.glb` out | Tests pass, and a sample opens correctly in Blender or a web viewer |
| 2. Viewer | Built-in avatar with turn, move, zoom, reset | Smooth on your phone; colours match the file |
| 3. Import and library | File picker, share, last avatar at start | Survives restart; damaged files do not break it |
| 4. Claude instructions | A text to paste into Claude with a picture | Three different pictures give valid files |
| 5. Version 2 | Picture to figure, recolour, export | - |
| 6. Version 3 | Movement | - |

### Workflow for a change

The tools and phone setup are the same as for the [widget](../shortcut-widget/README.md#development). The commands below will work once step 1 is done.

1. Create a branch.
2. Format or converter change: add a test in `voxel` first, then run `./gradlew :voxel:test`.
3. Look at the result on the computer: `./gradlew :voxel:run --args="avatar.json avatar.glb"`.
4. App change: `./gradlew lintDebug assembleDebug`, then `./gradlew installDebug`.
5. On the phone, check start, all gestures, one good import and one damaged file.
6. If the format changed, raise `version` and keep reading old files.
7. Update this README and open a pull request.

## Decisions before step 1

1. Are small coloured cubes the look you want?
2. Should the avatar be a full body or only a head and shoulders?
