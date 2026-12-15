# VoiceKit Assistant v0.1.0

**Create your own AI voice assistant in minutes.**

[Version française (README.fr.md)](README.fr.md)

**VoiceKit Assistant** lets you build, configure, test, and save your own standalone AI voice assistant on an **M5Stack CoreS3**, with no programming required.

VoiceKit Assistant is distributed in **two editions from a single codebase**:
- **Web Edition** (`dist-web/`): standalone static HTTPS web app (`https://calmtechnology-ch.github.io/VoiceKit-Assistant/`), usable directly from Google Chrome or Microsoft Edge with no local installation.
- **Local Edition** (`server.js` / `start.bat`): local Node.js edition running on `http://127.0.0.1:3001`, designed to coexist cleanly alongside VoiceKit Studio (`http://127.0.0.1:3000`).

---

## Ecosystem Overview

| Project | Role |
|---|---|
| **[VoiceKit](https://github.com/calmtechnology-ch/VoiceKit)** | C++17 / Arduino voice library for M5Stack CoreS3 (`v0.6.7.2`) |
| **[VoiceKit Studio](https://github.com/calmtechnology-ch/VoiceKit-Studio)** | Discovery and exploration environment for VoiceKit |
| **VoiceKit Assistant** | Dedicated product to create and personalize your own standalone AI voice assistant |

> **Technical origin**: VoiceKit Assistant v0.1.0 was initialized as an independent project from VoiceKit Studio `v0.6.1` (commit `23fa9e83a3d904082e8449e177ab057e41bb84a9`), preserving functional equivalence, USB NDJSON protocol v1, NVS compatibility, and `VoiceKit v0.6.7.2`.

---

## What You Need

- 1 × **M5Stack CoreS3**
- 1 × **USB-C data cable** connected to your computer
- 1 × **2.4 GHz Wi-Fi network** with Internet access
- 1 × **Google Gemini** or **OpenAI** API key (one is enough to start)
- **Google Chrome** or **Microsoft Edge** on desktop (Windows 11 recommended)

---

## Quick Start (User)

1. **Open VoiceKit Assistant** in **Google Chrome** or **Microsoft Edge**:
   - **Web Edition (HTTPS)**: [https://calmtechnology-ch.github.io/VoiceKit-Assistant/](https://calmtechnology-ch.github.io/VoiceKit-Assistant/)
   - **Local Edition**: double-click **`start.bat`** (or run `npm install && npm start`) and open **`http://127.0.0.1:3001`**.
2. **Connect your CoreS3** via USB-C and click **Connect my CoreS3** to grant browser USB permission.
3. **Install firmware directly from the browser**: click **Install or recover VoiceKit** if your CoreS3 does not yet run VoiceKit Assistant firmware `v0.1.0`.
4. **Configure Wi-Fi and AI provider** (Gemini Live or OpenAI Realtime), select a voice and language (FR / EN), and customize your assistant's instructions.
5. **Test & go standalone**: talk to your assistant, verify automatic saving to NVS, then unplug the USB data cable and power your CoreS3 independently.

---

## Developer & Maintainer Commands

Requires **Node.js LTS 18+** (and **PlatformIO** for firmware compilation):

```powershell
npm ci                         # Install reproducible dependencies
npm run firmware:build:generic # Compile generic CoreS3 firmware v0.1.0 (no secrets)
npm start                      # Launch Local Edition on http://127.0.0.1:3001
npm test                       # Run Node.js unit & integration tests
npm run build:web              # Build static Web Edition into dist-web/
npm run verify:web             # Verify dist-web/ integrity, SHA-256, CSP, zero secrets
npm run preview:web -- --base-path /VoiceKit-Assistant --port 4173
npm run test:e2e               # Run Local Edition Playwright E2E tests
npm run test:web               # Run Web Edition Playwright E2E tests (dist-web/ only)
```

---

## Documentation

- [README.fr.md](README.fr.md) — Documentation complète en français
- [CHANGELOG.md](CHANGELOG.md) — Release history
- [docs/MIGRATION_REPORT.md](docs/MIGRATION_REPORT.md) — Technical origin and reference audit
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Architecture (Web Edition, Local Edition & CoreS3 Firmware `v0.1.0`)
- [docs/QUICK_TESTS.md](docs/QUICK_TESTS.md) — 6 short physical hardware tests (`QUICK-01` to `QUICK-06`)
- [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md) — Pre-release and GitHub Pages checklist
- [docs/PROTOCOL.md](docs/PROTOCOL.md) — USB NDJSON v1 protocol
- [docs/WEB_SECURITY.md](docs/WEB_SECURITY.md) & [docs/CREDENTIALS_SECURITY.md](docs/CREDENTIALS_SECURITY.md) — Privacy and credential protection

---

## License

MIT License — © calmtechnology-ch.
