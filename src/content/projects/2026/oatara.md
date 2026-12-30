---
title: "Oatara - Private Meeting Recorder With On-Device ASR"
summary: "🎙️ Private meeting recorder with on-device ASR, mic and system audio, and AI notes via ACP agents or local models. Built with Wails 3, Go, and React."
date: "Dec 06, 2026"
draft: true
tags:
- Go
- Wails
- Typescript
- AI
- macOS
- Linux
coverImage: '@assets/Projects/2026/oatara.webp'
repoUrl: https://github.com/KurutoDenzeru/Oatara
coverAlt: 'Oatara - Private Meeting Recorder With On-Device ASR'
---

## ⚡ Getting Started

Bun and Go are the whole toolchain. Wails uses the system webview, so there is no bundled browser.

Clone with the `whisper.cpp` submodule so the build has its sources:

```bash
git clone --recurse-submodules https://github.com/KurutoDenzeru/Oatara.git
cd Oatara
bun install
source ./scripts/build-whisper.sh
wails3 dev
```

Already cloned without submodules? Fetch them before building:

```bash
git submodule update --init --recursive
```

Release build:

```bash
source ./scripts/build-whisper.sh
wails3 build
```

Downloads use a self-signed build. macOS may refuse the first launch. Open System Settings, go to Privacy & Security, and click Open Anyway beside Oatara. macOS remembers approval for that build.

Signing and notarization need an Apple Developer account.

### Requirements

- End users need only a supported OS.
- Builders also need Go 1.27.5, Bun 1.5+, and Wails CLI v3.2.0.
- **macOS 13.0+** — about 24 MB installer.
- **Windows 10 or later** — the installer sets up the WebView2 runtime.
- **Linux x86_64** — GTK 4 and WebKitGTK 6.0 runtime libraries.
- FFmpeg is not bundled. M4A, AAC, OGG, Opus, and WebM import needs FFmpeg on PATH.

Wails dev mode starts its own Vite server through the taskfile. Do not run `bun run dev` at the same time, or the second server fails with `EADDRINUSE`.

---

## 🎙️ ASR Market

The ASR Market lists open speech models Oatara can run locally, plus files-only exports and remote API-only repos. Download, pause, resume, and uninstall run from each row.

Transformers, MLX, GGUF, NeMo, CTranslate2, and Optimum models use Python sidecars. They need Python 3 with the engine packages, or `uv` so Oatara can fetch missing packages. Built-in sherpa-onnx and GGML models need no Python.

| Model                      | Provider    | Engine       |    Size | Languages                                                         |
| -------------------------- | ----------- | ------------ | ------: | ----------------------------------------------------------------- |
| Cohere Transcribe 2.0 Nano | CohereLabs  | MLX          | ~939 MB | en, fr, de, it, es, pt, el, nl, pl, zh, ja, ko, vi, ar            |
| Qwen3-ASR 0.6B             | Qwen        | Transformers | ~1.9 GB | 30 languages incl. zh, yue, en, ja, ko, ar, hi, ru, th, vi        |
| Nemotron Streaming 3.5     | NVIDIA      | NeMo         | ~2.4 GB | 35 languages incl. en, es, de, fr, it, ar, ja, ko, pt, ru, hi, zh |
| Parakeet TDT 0.6B v3 int8  | csukuangfj  | ONNX         | ~672 MB | 25 European languages incl. en, de, fr, es, it, ru                |
| SenseVoice Small           | FunAudioLLM | GGUF         | ~254 MB | zh, yue, en, ja, ko                                               |
| Whisper large turbo        | OpenAI      | GGML         | ~538 MB | 100 languages                                                     |
| Whisper large v3           | Systran     | CTranslate2  | ~3.1 GB | 100 languages                                                     |

Each language uses its dedicated model when one exists, and Whisper otherwise. Diarization uses pyannote segmentation 3.0 (MIT) and the NVIDIA NeMo TitaNet small embedding model. The first transcription downloads both, about 45 MB.

---

## 🔌 MCP

The app binary serves the library to MCP clients over stdio.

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

Tools: `list_meetings`, `search_meetings`, `get_meeting`. The server reads the same SQLite database as the app. Pass `--db <path>` to read another one; the default is `~/Library/Application Support/com.oatara.app/oatara.db`.

The server only reads. It does not record, transcribe, or change meetings.

---

## 🤝🏻 Contributing

Contributions are always welcome, whether you’re fixing bugs, improving docs, or shipping new features that make the project better for everyone.

Check out `Contributing.md` to learn how to get started and follow the recommended workflow.

---

## ⚖️ License

This project is released under the Apache-2.0 License, giving you the freedom to use, modify, and distribute the code with minimal restrictions.

For the full legal text, see the `LICENSE` file.
