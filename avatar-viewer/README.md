# Avatar app (plan)

A possible Android app for the character in [`avatar-artifact/`](../avatar-artifact/README.md), for what a page inside Claude cannot do: work offline, open from its own icon, talk using AI, and save animations.

**Status: plan only. Nothing here is built yet.** Start it once the artifact feels right.

## Approach

The app shows the same avatar page inside an Android web view, with the font stored in the app. The character is then developed once and used in both places. The app will control her through `avatar.mood(...)` and `avatar.move(...)`, which return to the page once the still pose is finished.

This replaces the earlier ideas of a 3D engine and a cube-based file format. The character is now 2D pixel art drawn by the page itself.

## Functions

| Version | Functions |
|---|---|
| 1. Viewer | Opens her at start, offline. Same view controls, emotions, moves and colours |
| 2. Short animations | Put emotions and moves in order with a length for each, play, save, and export as a video |
| 3. AI avatar | You type or speak; she answers with text or voice, moves her mouth and picks an emotion that fits the answer |

## Limits for the AI version

- The app **cannot use a Claude subscription login**; Anthropic does not allow that in other apps ([terms](https://code.claude.com/docs/en/legal-and-compliance)). It needs a Claude API key.
- [Max includes $100 and Ultra $200 of API credits a month](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers). Pro includes none, so usage is paid separately.
- The key is typed into settings and stored encrypted, never built into the app.
- The Claude API takes text and images, not sound. Speech is turned into text, and back, on the phone.
- Versions 1 and 2 need no AI and no internet permission.

## Usage (planned)

1. Install the app and open it; she appears in the state you left her.
2. Version 2: add steps such as "happy, wave, 2 seconds", play them, then share the video.
3. Version 3: enter an API key in settings, tap the mic and speak.

## Development

| Step | Done when |
|---|---|
| 1. Web view with the page stored in the app | She opens in flight mode, and all gestures feel smooth on your phone |
| 2. Remember state, handle rotation and large screens | Restart and rotation change nothing |
| 3. Animation steps, playback, saving | A saved animation plays the same after a restart |
| 4. Video export | The file plays in the phone's gallery |
| 5. AI answers with an emotion | Every answer uses one of the existing emotions |
| 6. Speech in and out | The mouth starts and stops with the voice |

Tools, phone setup and commands are the same as for the [widget](../shortcut-widget/README.md#development). For each change: create a branch, change the character in `avatar-artifact/` or the app here, run `./gradlew testDebugUnitTest lintDebug assembleDebug`, install, try it on the phone, update this README, and open a pull request.
