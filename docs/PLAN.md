# Plan: Claude widget + voxel avatar app (Android 17)

Status: proposal, no code yet. Facts checked 2026-12-28. Items marked **(test on phone)** are not confirmed by official documentation.

## Work plan

No code is written until the decisions in section 7 are made.

| Step | Result | Done when |
|---|---|---|
| 0. Phone checks | Section 6 answered | Each link recorded as works / does not work |
| 1. Widget, mode A | Three buttons opening the Claude app | Works from the home screen, including when Claude is closed or not installed |
| 2. Avatar viewer | Loads GLB at start; rotate, move, zoom, import | Reopens the last avatar after a restart; a damaged file does not crash it |
| 3. Avatar creation | `avatar.json` format, checker, converter, Claude instructions | A picture becomes an avatar in the viewer |
| 4. Own chat and voice, mode B | Java SDK checked on Android first, then Text chat, history, mic, spoken replies | Mic tap to spoken answer without touching the screen again |
| 5. Extras | Avatar image in widget, idle and talking animation | - |

Steps 1 to 3 need no API key. Step 4 is the only one that does.

## 1. What is possible

| Goal | Verdict | Why |
|---|---|---|
| Sign in to a Claude Pro/Max plan inside our app | **Blocked** | Anthropic does not permit third-party apps to offer Claude.ai login or route requests through plan credentials [1] |
| Use a plan by opening the official Claude app | **Possible, limited** | The widget opens the Claude app, which uses your plan as normal |
| Use a plan's API credits inside our app | **Possible on Max, Ultra, Team** | Max includes $100 and Ultra $200 of API credits a month, claimed through a linked Console organization [2]. Pro is not included; it needs a separately paid API key |
| Mic button straight into Claude's own voice mode | **No known way** | No public link or intent exists [3]. Our own voice screen is the alternative |
| New session button | **Possible** | See section 2 |
| Current chat button | **Full in our chat, partial in the Claude app** | We found no documented way to look up the latest claude.ai chat |
| Load an avatar at start; rotate, move, zoom | **Possible** | Standard GLB file + SceneView (Apache-2.0) [4] |
| Claude creates the avatar from a picture | **Possible, stylised** | Claude reads images but does not output 3D files. It can write voxel data, which we convert to a model |
| Live, rotating 3D avatar in the widget | **Blocked** | Widgets cannot host a 3D view. A still image works |

## 2. The widget

There are two ways to connect it. The widget can support both, set per button.

| Button | A: opens the Claude app (uses your plan) | B: opens our own chat (uses an API key) |
|---|---|---|
| Mic | New chat, then you tap the mic yourself | Opens listening immediately, and speaks the reply |
| New session | `claude://claude.ai/new` **(test on phone)**: works in a community widget [5], not officially documented for Android. For Claude Code: `claude://code/new`, documented [6] | New conversation |
| Current chat | Brings the Claude app to the front, normally where you left it **(test on phone)**. For Claude Code, `claude://code/{session-id}` opens a specific session [6] | Opens the latest conversation |

Chats in B are separate from claude.ai: no shared history, projects or memory.

**Already available:** the official Claude widget has new chat, camera and dictation buttons [7]. On paid plans Claude can also build custom widgets [8]. If those are enough, part 1 may not need an app; the main gaps are "current chat" and one-tap spoken conversation.

### How voice works in B

Tap mic -> our screen opens -> Android speech-to-text -> Claude API (text, streamed) -> Android text-to-speech.

- The Claude API takes text and images, not audio, so speech conversion happens on the phone.
- This is turn-by-turn. It will not sound like, or interrupt like, Claude's own voice mode.

## 3. The avatar

"3D pixel art" is treated here as **voxel art**: a figure built from small coloured cubes.

    reference picture -> Claude -> avatar.json (voxels) -> converter -> avatar.glb -> app

- **avatar.json** (what Claude writes): grid size, colour palette, and named parts (head, body, arms, legs), each a list of coloured boxes. It is small, easy to check and easy to edit ("make the hair longer").
- **avatar.glb** (what the app loads): a standard 3D format, so Blender, Blockbench or an image-to-3D service can replace Claude later without changing the app.
- Colours are stored per vertex, not in textures, which keeps edges sharp. Parts stay separate so they can be animated later.
- Suggested size: about 32 x 32 x 48. Expect recognisable hair, clothes and colours, not a portrait likeness.

**Your plan can be used here without an API key:** ask Claude in the Claude app or Claude Code to write `avatar.json`, then share or open that file in our app.

Viewer: one finger rotates, two fingers move, pinch zooms, double tap resets. The last avatar loads at start; a bundled one is the fallback.

## 4. Restrictions to design around

**Anthropic**
- No Claude.ai login, and no collecting or storing Claude session tokens [1].
- "Sign in with Claude" (beta) gives identity only, not plan usage. Linked billing bills a Console organization and excludes subscription plans [9].
- A subscriber's API credits cannot pay for linked-billing use [9]. For a personal app, use your own API key instead.
- Do not use the Claude name or logo as the app's name or icon.

**API key**
- Never build the key into the APK, because it can be extracted. Enter it in settings and encrypt it with Android Keystore.
- Set a spend limit in the Console.
- Publishing the app would mean each user supplies a key, or running a backend.

**Android 17 (API 37)**
- A widget cannot record audio. The button must open a screen or start a microphone foreground service. Microphone permission is needed.
- Background audio is silenced without a foreground service that qualifies as user-started; widget taps do qualify [10]. Version 1 keeps voice on a visible screen, which avoids this.
- Widget images over the memory limit crash the update [11]. The avatar image must be scaled down.
- On large screens, portrait lock is ignored [11]. Layouts must resize.
- `claude://` links may change in any Claude update. Fall back to opening the app normally.

## 5. Technical choices

- One repository and one app: the widget, chat and avatar share settings, and the avatar can later react during voice chat.
- Kotlin, Jetpack Compose, compile/target SDK 37, min SDK 31.
- Widget: Jetpack Glance 1.2.0 (stable). RemoteCompose is still alpha, and Google recommends Glance for most production widgets [12].
- 3D: SceneView 4.85.0 (Filament underneath).
- Claude: official Java SDK (3.27.0). Its README does not mention Android, so check this first; the fallback is plain HTTPS.
- Model: Claude Opus 5.6 by default, changeable in settings. A short exchange (2,000 tokens in, 300 out) costs about $0.014 at $4/$20 per million tokens, plus thinking tokens. Opus 5.6 requires 30-day data retention.
- Storage: Room for conversations, app files for avatars.

## 6. Phone checks

With USB debugging on and the Claude app installed:

    adb shell am start -a android.intent.action.VIEW -d 'claude://claude.ai/new' -p com.anthropic.claude
    adb shell am start -a android.intent.action.VIEW -d 'claude://code/new' -p com.anthropic.claude
    adb shell monkey -p com.anthropic.claude -c android.intent.category.LAUNCHER 1

1. Does the first open a new chat?
2. Does the second open a new Claude Code session?
3. With a chat open, go to the home screen and run the third. Does it return to that chat? Repeat after swiping Claude away.
4. Copy a chat's address from claude.ai in a browser and open it on the phone. Does it open in the app? If so, "current chat" can be a chat you pin.

## 7. Decisions needed

1. Which Claude plan? On Max or Ultra, mode B can run on the monthly credits. They expire each month, and the linked Console organization cannot be changed without support.
2. Is mode A's extra tap for voice acceptable, or is mode B needed?
3. Personal use only, or publish on Google Play?
4. Is voxel art the look you mean?

## Sources

1. https://code.claude.com/docs/en/legal-and-compliance
2. https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers
3. https://github.com/anthropics/claude-code/issues/108936 (user report, closed without an Anthropic answer)
4. https://github.com/sceneview/sceneview
5. https://github.com/clayboicardi/modern-claude-widget
6. https://support.claude.com/en/articles/14898120-open-the-claude-mobile-app-with-a-link
7. https://support.claude.com/en/articles/10534883-use-the-claude-widget-on-android
8. https://support.claude.com/en/articles/18999073-make-your-own-home-screen-widgets-with-claude-for-android
9. https://support.claude.com/en/articles/18467148-use-your-claude-platform-account-in-a-third-party-app
10. https://developer.android.com/about/versions/17/changes/bg-audio
11. https://developer.android.com/about/versions/17/behavior-changes-17
12. https://developer.android.com/blog/posts/remote-compose-gaming-widgets
