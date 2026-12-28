# Android projects

Each project has its own directory, build and README. None of them connects to an AI service today.

| Project | What it is | Status |
|---|---|---|
| [`shortcut-widget/`](shortcut-widget/README.md) | Home screen widget with three buttons that open the official Claude app | Version 0.1 |
| [`avatar-artifact/`](avatar-artifact/README.md) | 2D pixel-art character, as a page in the Claude app | In progress: one front view, with a skeleton, five expressions and three moves |
| [`avatar-viewer/`](avatar-viewer/README.md) | Android app for the same character: offline, animations, later AI | Planned, no code yet |

## Why no AI access

Anthropic does not allow other apps to offer Claude.ai login or to use a Claude subscription on a user's behalf ([terms](https://code.claude.com/docs/en/legal-and-compliance)). So the widget only opens the official Claude app, where your plan works as usual, and the avatar page makes no AI calls. An AI avatar would need a separate API key; see the [avatar app plan](avatar-viewer/README.md).
