---
title: "Orbiqa Blast - A Brighter Block Puzzle"
summary: "🧩 An 8x8 block puzzle that grows to 10x10. Free rotation, five field powerups, combo chains, and original procedural art, audio, and music. Built with Godot 4.7.2 for Windows, Linux, macOS, Web, and Android."
date: "Dec 02, 2026"
draft: false
tags:
- Godot
- Android
- HTML
- Itch.io
demoUrl: https://kurutodenzeru.itch.io/orbiqa-blast
repoUrl: https://github.com/KurutoDenzeru/Orbiqa
coverImage: '@assets/Projects/2026/orbiqa.webp'
coverAlt: 'Orbiqa Blast - A Brighter Block Puzzle'
---

An 8x8 block puzzle that grows to 10x10. Place three-piece groups, clear rows and columns, chain combos, and use earned field powerups.

## 🎯 What this is, and why you would play it

| Feature | What it gives you |
|---|---|
| **Easy to start** | Tap or drag a piece. The board shows every valid cell. |
| **One more run** | Combo chains, perfect clears, and a crown for your best score. |
| **Powerups** | Bomb, Triple Beam, Color Blast, Cross Blast, and Hammer attach to filled blocks. Tokens arrive every 3 lines and queue at the cap. |
| **Growing board** | The grid grows from 8x8 to 9x9 at 1,500 points and 10x10 at 5,000. |
| **Pressure curve** | After the grid cap, heavier pieces become common and the combo window tightens. |
| **Plays your way** | Touch, mouse, keyboard, and gamepad share one input path. Right-click rotates a dragged piece. Xbox, PlayStation, and Nintendo glyphs switch automatically. |
| **Looks alive** | Animated menus, layered board art, soft lights, particles, and glossy blocks. |
| **Sounds alive** | A procedural music loop, layered effects, reverb, and a master limiter. |
| **Fits your setup** | Four settings tabs cover audio, display, accessibility, and controls. |
| **Progress** | Statistics track best combo, field powerup use, perfect clears, and the largest grid. A local leaderboard keeps the top runs. |
| **No accounts** | No ads, no online service, and no telemetry. |

The base rules start from the standard Block Blast loop, with free piece rotation. The name, art, UI, sounds, and music are original.

---

## 🕹️ Controls

| Action | Touch and mouse | Keyboard | Gamepad |
|---|---|---|---|
| Select piece | Tap or drag a tray piece | `1` `2` `3`, or `Q` / `E` | LB / RB, then A |
| Rotate piece | **ROTATE** button, tap the selected tray piece again, or right-click it | `T` | X / Square / Y (Nintendo) |
| Aim | Drag, or hover with the mouse | Arrow keys or WASD | D-pad or left stick |
| Place | Release, click, or tap a valid cell | Space or Enter | A / Cross / B (Nintendo) |
| Cancel | Tap the tray shelf outside a well | Esc or Backspace | B / Circle / A (Nintendo) |
| Pause | Gear button | P, or Esc with no piece | Start |
| Undo | Bottom **UNDO** button on touch devices | `Z` | Back / Select |
| Field powerup | Tap a marked block | `F`, or clear its line | Y / Triangle / X (Nintendo), right stick click, or clear its line |

Every 5 cleared lines attaches a random field powerup to a filled block. Tap the marked block or clear its line to trigger it. Bomb clears a 3x3 area, Triple Beam clears three rows, and Color Blast clears one block color. Undo restores the last action without a charge. Each tray piece rotates freely in 90-degree steps, with no charge and no inventory.

---

## 🧱 Tech Stack

- [Godot 4.7.2](https://godotengine.org): Game engine and renderer, Forward Plus.
- [GDScript](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/): All game logic, UI, and procedural generation.
- [Lilita One](https://fonts.google.com/specimen/Lilita+One): Interface font, SIL Open Font License 1.1.
- [Kenney Input Prompts](https://kenney.nl/assets/input-prompts): Keyboard and controller glyphs, CC0.

---

## ❤️ Health

The site exposes a health endpoint at `/api/health` for the deployed build.

---

## 🚀 Getting Started

Open the folder in Godot 4.7.2, or run:

```sh
godot --path .
```

The menu is `scenes/main_menu.tscn`. The game is `scenes/game.tscn`.

New players start a short interactive tutorial. It teaches placing, rotation, a row clear, all five powerups, and undo. Use **HOW TO PLAY** to replay it at any time. The first Play starts it automatically.

---

## 📦 Build

Export presets cover Windows, Linux, macOS, Web, and Android:

```sh
godot --headless --path . --export-release "Windows Desktop" build/orbiqa-windows.zip
godot --headless --path . --export-release "Linux" build/orbiqa-linux.zip
godot --headless --path . --export-release "macOS" build/orbiqa-macos-universal.zip
godot --headless --path . --export-release "Web" build/index.html
tools/package.sh
```

The package is `com.orbiqa.blast`, version `1.0.0`, arm64, target SDK 36. Signing, notarization, and Itch.io notes live in `docs/DISTRIBUTION.md`.

---

## 🧪 Tests

```sh
godot --headless --path . --script res://tests/test_core.gd
godot --headless --path . --script res://tests/game_test.gd
godot --headless --path . --script res://tests/settings_panel_test.gd
godot --headless --path . --script res://tests/statistics_test.gd
godot --headless --path . --script res://tests/leaderboard_test.gd
```

Run the pointer, screenshot, layout, and performance tests in a window. The headless window is 64 x 64, so pointer coordinates do not match.

---

## 📄 Licenses

- **Code:** no license file is set yet.
- **Font:** Lilita One, SIL Open Font License 1.1.
- **Controller and keyboard art:** Kenney Input Prompts, CC0.
- **Blocks, particles, SFX, music, banner:** procedural and self-authored.

See `docs/CREDITS.md` and `docs/GRAPHICS.md` for the full list.
