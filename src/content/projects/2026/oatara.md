---
title: "Oatara - Private Meeting Recorder With On-Device ASR"
summary: "🎙️ Private meeting recorder with on-device ASR, mic and system audio, and AI notes via ACP agents or local models. A Go shell built with Wails 3 hosts a React frontend; no bot joins the meeting and no audio leaves the machine."
date: "Dec 06, 2026"
draft: false
tags:
- Go
- Wails
- React
- Typescript
- AI
coverImage: '@assets/Projects/2026/oatara.webp'
repoUrl: https://github.com/KurutoDenzeru/Oatara
coverAlt: 'Oatara - Private Meeting Recorder With On-Device ASR'
---

---

## 🥣 What this is

Oatara is a local-first meeting notes app for macOS, Windows, and Linux. It listens to meetings and turns talk into notes, while everything stays on your machine: no bot joins your call, and no audio uploads anywhere.

A recording opens two capture streams, your microphone and the meeting's system audio. Each stream is archived as FLAC while the talk runs, so a crash costs at most the unfinished tail frame. Speech recognition runs entirely on-device through sherpa-onnx and whisper.cpp. Speaker separation labels every turn, voiceprints recognize people you enrolled, and AI notes are written through an ACP agent or a local model.

## ✨ Features

- **Mic and system audio capture:** Two separate streams, archived as FLAC while you talk, with crash recovery that rebuilds the stream.
- **On-device ASR:** Speech recognition through sherpa-onnx and whisper.cpp, with a downloadable ASR Market of open speech models.
- **Speaker separation:** Your stream and theirs never mix during naming. Voiceprints recognize enrolled people, and taught names always win over automatic guesses.
- **AI notes:** Notes are written through an ACP agent or a local model. Only the text you send to a cloud agent ever leaves your machine.
- **Screen snapshots:** Snapshots stored as optimized WebP images inside meeting notes.
- **Deep search:** Full-text search across titles, notes, and transcripts, with highlights.
- **MCP server:** The app binary serves the library to MCP clients over stdio.
- **Meeting detection:** Auto-detects browser meetings and auto-stops when the meeting ends or stays silent.

---

## 🧱 Tech Stack

- [Wails 3](https://wails.io): Desktop shell hosting the React frontend in the system webview.
- [Go](https://go.dev): Backend, audio capture, ASR integration, and storage. Go 1.26.
- [React](https://reactjs.org): Component-driven UI library, v19.
- [TypeScript](https://www.typescriptlang.org): Static typing across the frontend, TypeScript 7.
- [Vite](https://vitejs.dev): Frontend dev server and build tool, v8.
- [Tailwind](https://tailwindcss.com): Utility-first styling system, v4.
- [shadcn/ui](https://ui.shadcn.com): UI primitives and design tokens.
- [SQLite](https://modernc.org/sqlite): Local storage through modernc/sqlite, a pure Go driver.
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx): On-device speech recognition runtime, patched in `third_party/sherpa-patched`.
- [whisper.cpp](https://github.com/ggml-org/whisper.cpp): Whisper speech recognition, bound through Go, built by `scripts/build-whisper.sh`.
- [ACP](https://agentclientprotocol.com): Agent Client Protocol for AI notes through local agents or models.
- [i18next](https://www.i18next.com): Internationalization.
- [oxlint / oxfmt](https://oxc.rs): Linting and formatting.
- [Vitest](https://vitest.dev): Frontend test runner.

---

## 🎙️ ASR Market

The ASR Market lists open speech models Oatara can run locally. Download, pause, resume, and uninstall run from each row.

| Model                      | Provider    |     Size | Languages                                                       |
| -------------------------- | ----------- | -------: | --------------------------------------------------------------- |
| NVIDIA Parakeet v3         | NVIDIA      |  ~465 MB | en, es, fr, de, pt, it, nl, ru                                  |
| SenseVoice                 | FunAudioLLM |  ~999 MB | zh, en, ja, ko, yue                                             |
| Whisper small              | OpenAI      |  ~610 MB | th, hi, fil, ar, vi, id, bn, tr                                 |
| Cohere Transcribe 2.0 Nano | CohereLabs  |  ~492 MB | en, fr, de, it, es, pt, el, nl, pl, zh, ja, ko, vi, ar          |
| Whisper large v3           | OpenAI      | ~1019 MB | 99 languages                                                    |
| Qwen3-ASR 0.6B             | Qwen        |  ~838 MB | zh, yue, en, ar, de, es, fr, hi, it, ja, ko, pt, ru, th, tr, vi |

Each language uses its dedicated model when one exists, and Whisper otherwise. Diarization uses pyannote segmentation 3.0 (MIT) and the NVIDIA NeMo TitaNet small embedding model. The first transcription downloads both, about 45 MB.

---

## 🔌 MCP

The app binary serves the library to MCP clients over stdio:

```bash
/Applications/Oatara.app/Contents/MacOS/oatara --mcp
```

```json
{
  "mcpServers": {
    "oatara": {
      "command": "/Applications/Oatara.app/Contents/MacOS/oatara",
      "args": ["--mcp"]
    }
  }
}
```

The library database default is `~/Library/Application Support/com.oatara.app/oatara.db`.

---

## ⚡ Getting Started

Bun and Go are the whole toolchain. Wails uses the system webview, so there is no bundled browser.

```bash
git clone https://github.com/KurutoDenzeru/Oatara.git
cd Oatara
bun install
source ./scripts/build-whisper.sh
wails3 dev
```

Release build:

```bash
source ./scripts/build-whisper.sh
wails3 build
```

Downloads use a self-signed build. macOS may refuse the first launch. Open System Settings, go to Privacy & Security, and click Open Anyway beside Oatara. macOS remembers approval for that build.

### Requirements

- End users need only a supported OS.
- Builders also need Go 1.26 and Bun 1.2+.
- **macOS 13.0+** — about 24 MB installer.
- **Windows 10 or later** — the installer sets up the WebView2 runtime.
- **Linux x86_64** — GTK 4 and WebKitGTK 6.0 runtime libraries.
- FFmpeg is not bundled. M4A, AAC, OGG, Opus, and WebM import needs FFmpeg on PATH.

Wails dev mode starts its own Vite server through the taskfile. Do not run `bun run dev` at the same time, or the second server fails with `EADDRINUSE`.

---

## 🤝🏻 Contributing

Contributions are always welcome, whether you're fixing bugs, improving docs, or shipping new features that make the project better for everyone.

Run `go test ./...` before you open a pull request. See `CONTRIBUTING.md` for the recommended workflow.

---

## ⚖️ License

This project is released under the Apache-2.0 License, giving you the freedom to use, modify, and distribute the code with minimal restrictions.

For the full legal text, see the LICENSE file.