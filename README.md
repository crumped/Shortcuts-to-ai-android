# Android projects

Each project has its own directory, build and README. Neither shares code with the other, and neither connects to an AI service.

| Project | What it is | Status |
|---|---|---|
| [`shortcut-widget/`](shortcut-widget/README.md) | Home screen widget with three buttons that open the official Claude app | Version 0.1 |
| [`avatar-viewer/`](avatar-viewer/README.md) | Shows a 3D pixel-art avatar you can turn, move and zoom | Planned, no code yet |

## Why no AI access

Anthropic does not allow other apps to offer Claude.ai login or to use a Claude subscription on a user's behalf ([terms](https://code.claude.com/docs/en/legal-and-compliance)). So the widget only opens the official Claude app, where your plan works as usual, and the avatar viewer works offline with files.
