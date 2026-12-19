---
title: "Oatara - Private Meeting Recorder With On-Device ASR"
summary: "🎙️ Private meeting recorder with on-device ASR, mic and system audio, and AI notes via ACP agents or local models. A Go shell built with Wails 3 hosts a React frontend; no bot joins the meeting and no audio leaves the machine."
date: "Dec 06, 2026"
draft: true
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

## 🤝🏻 Contributing

Contributions are always welcome, whether you're fixing bugs, improving docs, or shipping new features that make the project better for everyone.

Run `go test ./...` before you open a pull request. See `CONTRIBUTING.md` for the recommended workflow.

---

## ⚖️ License

This project is released under the Apache-2.0 License, giving you the freedom to use, modify, and distribute the code with minimal restrictions.

For the full legal text, see the LICENSE file.
