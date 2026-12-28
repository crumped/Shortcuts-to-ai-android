# Chat Shortcuts

A home screen widget with three buttons for the official Claude app. It needs Android 12 or later and targets Android 17.

It has no internet access, requests no permissions and never sees your Claude account. It is not made or endorsed by Anthropic.

## Functions

| Button | Default | Other option in settings |
|---|---|---|
| **Talk** | Opens the phone's speech dialog, then passes your words to Claude as text for you to review and send | Opens a new chat, where you tap Claude's own mic |
| **New** | Opens a new chat | Opens a new Claude Code session |
| **Current** | Returns to the Claude app, normally where you left it | Always opens one chat whose address you pasted |

- **Two layouts:** icons only when small, icons with labels when there is room. Resize it from the home screen.
- **Colours** follow your wallpaper and light or dark mode.
- **If something is missing:**
  - Claude not installed: opens its Play Store page.
  - Claude does not open a link: opens the Claude app normally.
  - Claude does not accept dictated text: copies the text and opens a new chat, so nothing is lost.
  - No speech recognition on the phone: opens a new chat.

### Limits

- **Talk is dictation, not a spoken conversation.** We found no way for another app to start Claude's voice mode.
- **Current cannot look up your latest chat.** The Claude app shares no such information. If Android has closed Claude in the background, it may open on its start screen; a pasted chat address avoids that.
- **Links can change.** Only the Claude Code links are [documented for phones](https://support.claude.com/en/articles/14898120-open-the-claude-mobile-app-with-a-link). A Claude update could change the others.
- Speech is handled by the phone's speech app (often Google's), in that app's language and under its privacy terms.

## Usage

1. Install the app (see [Install on a phone](#install-on-a-phone)) and open **Chat Shortcuts**.
2. Tap **Add widget to home screen**. If nothing happens, touch and hold the home screen, choose Widgets, then Chat Shortcuts.
3. Press **Try it** under each button to check that it works with your version of Claude.
4. Change options if you like. They apply immediately.

To set a fixed chat for **Current**: open the chat on claude.ai in a browser, copy its address, paste it in settings and tap **Save**. Save an empty field to undo it.

### Check on your phone

These depend on the real Claude app and could not be tested during development:

- [ ] **New** opens an empty chat, not only the app
- [ ] **New**, set to Claude Code, opens a new session
- [ ] **Talk** puts your words in a message in Claude
- [ ] **Current** returns to the open chat after pressing Home
- [ ] **Current** with a pasted address opens that chat

## Development

### Requirements

- JDK 17 or later (21 is used here)
- Android SDK with platform 37 and build tools 37. Android Studio installs both; otherwise:

      sdkmanager "platform-tools" "platforms;android-37.0" "build-tools;37.0.0"

- `ANDROID_HOME` set to the SDK folder, or `sdk.dir=...` in `local.properties`

### Everyday commands

Run these in `shortcut-widget/`:

| Task | Command |
|---|---|
| Unit tests | `./gradlew testDebugUnitTest` |
| Android checks | `./gradlew lintDebug` |
| Build the app | `./gradlew assembleDebug` |
| Build and install | `./gradlew installDebug` |

The app file is `app/build/outputs/apk/debug/app-debug.apk`.

### Install on a phone

1. In Settings > About phone, tap **Build number** seven times.
2. In Developer options, turn on **USB debugging**.
3. Connect the phone, accept the prompt and run `./gradlew installDebug`.

To update, run the same command; settings are kept. A build from another computer has a different signing key, so uninstall the old one first.

### Workflow for a change

1. Create a branch.
2. If the change affects what a button does, change `Destination.kt` and add a test first.
3. Run the tests, checks and build.
4. Install it, then try each button in settings and on the home screen, in both widget sizes, in light and dark mode.
5. Raise `versionCode` and `versionName` in `app/build.gradle.kts` for a version you will keep using.
6. Update this README if behaviour changed, then open a pull request.

### Code

All code is in `app/src/main/java/io/github/crumped/shortcutwidget/`.

| File | Purpose |
|---|---|
| `Destination.kt` | Decides what each button does; checks pasted addresses. Plain Kotlin, unit tested |
| `ShortcutWidget.kt` | Draws the widget and connects the buttons |
| `ActionActivity.kt` | Invisible screen that carries out a press, including dictation |
| `ClaudeApp.kt` | Opens the Claude app, with the fallbacks |
| `SettingsActivity.kt`, `SettingsStore.kt` | Settings screen and storage |

To add a button: add it to `Button`, give it a destination, add it to both `widget_*.xml` layouts, and connect it in `ShortcutWidget.build`.

### See what a button sends

    adb logcat -s ActivityTaskManager

Press a button and look for `START` lines that name `com.anthropic.claude`.

## Ideas for later

- Dictation language setting
- Fourth button, for example camera or Claude Code
- Choice of colours or transparency
- Different settings for each widget
