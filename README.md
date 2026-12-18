# Parlons — French from A0 to B1

**Current learning release: V16.2 — Reading & Listening (Claude-only, based on V16.0)**

A personal interactive French-learning application with Canadian French audio and English guidance, designed for everyday and workplace conversation. The local learning tools need no AI account or build service. Dynamic Camille coaching requires a compatible Claude AI-enabled Artifact and its available usage allowance.

## Start learning

- **Static website:** serve the repository root over HTTPS. Open `index.html`. GitHub Pages or Cloudflare Pages can publish the root without a build command.
- **Claude:** upload [Parlons_Claude_Artifact.html](Parlons_Claude_Artifact.html) to Claude and request an AI-enabled Artifact. The file includes embedded lessons, dictionary, CSS and workbook; host microphone and AI capabilities depend on Claude.
- **Local development:** run `python3 -m http.server 8000` from the root, then open http://localhost:8000/. Direct file opening is not a reliable way to test the modular app.
- **Progress:** local to the current browser/origin. Use existing backup/export features before switching devices or deployments.

### Start today’s learning

The Today dashboard now offers a saved, level-specific five-stage guided session: retrieval, sentence patterns, listening comprehension, speaking/recording, and lesson-connected Camille conversation. The 30 minutes are suggested, not a timer or certified proficiency claim. Resume an unfinished session even on another day. Independent practice remains available from the existing menus. On every seventh finished session the plan reviews prior material. If Claude or microphone access is unavailable, skip or self-check without creating fake speaking evidence.

### Reading & Listening Lab

Open **Practice lab → Reading & Listening**. The existing study-level selector filters the 40 passage library: A0 (10), A1 (15), A2 (10), B1 (5). Use the full-text player (normal or slow), individual line audio, optional English translations, keyword/topic filters, and 85 comprehension questions. Listen-first mode conceals the passage and requires complete playback before questions unlock. Read aloud, record a short clip locally (up to 30 seconds), replay and self-check; this is not acoustic scoring. Each level has separate resume and checked comprehension progress; missed answers enter Weak Areas. Paste personal texts into the local-only editor rather than adding personal details to a published source. The 40 curated texts include the supplied examples (with small language corrections and a fictionalized self-introduction) and all 22 topic themes from the supplied document. V16.1 multi-AI remains parked; Claude is the only AI provider.

### What is included

78 lessons (A0: 10, A1: 47, A2: 12, B1: 9), 4,266 vocabulary entries, 10,109 offline dictionary entries, 68 Foundations verbs with six core tenses, question and sentence mastery, pronunciation, numbers, workbook, daily sentence recall, adaptive review, Weak Areas, separate level mastery and readiness checks, Claude tutor and speaking partner.

Readiness results are learning indicators, not official CEFR/TEF/TCF scores. Speech-to-text is not acoustic pronunciation assessment.

## Repository guide

| Location | Responsibility |
| --- | --- |
| [index.html](index.html), [app.js](app.js), [styles.css](styles.css) | Canonical app shell, core learning UI and shared styles |
| [modules/](modules/) | Separate learning features: vocabulary, sentences, Foundations, level progress, dictionary, reading, adaptive revision and voice |
| [data/](data/) | Canonical lesson, dictionary and workbook exercise JSON |
| [studio.js](studio.js), [saison-practice.html](saison-practice.html) | Learning studio and original interactive workbook |
| [sw.js](sw.js), [manifest.webmanifest](manifest.webmanifest), [icons/](icons/) | Offline cache and PWA |
| [Parlons_Claude_Artifact.html](Parlons_Claude_Artifact.html), [parlons.html](parlons.html) | Generated HTML; do not hand-edit |
| [backend/](backend/) | Existing Cloudflare REST AI Worker (legacy/separate integration); deployment path retained |
| [optional-pronunciation-worker/](optional-pronunciation-worker/) | Optional Azure acoustic assessment; disabled by default |
| [tests/](tests/), [scripts/](scripts/) | Regression tests, validation, audits and reproducible generation |
| [docs/](docs/) | Technical and historical documentation |

## Development and release

Use Node.js 22+ and Python 3. No npm packages are required.

```sh
npm run build
npm test
```

The build regenerates both HTML derivatives from canonical source. Validation checks source/HTML consistency, JS syntax, cache paths, lesson/dictionary inventory, level flows, dictionary and Foundations, partner and voice mocks, and the optional Worker.

- [Architecture and module map](docs/ARCHITECTURE.md)
- [Development workflow](CONTRIBUTING.md) and [agent instructions](AGENTS.md)
- [Deployment and microphone troubleshooting](docs/DEPLOYMENT.md)
- [Learning data and local progress](docs/DATA_AND_PROGRESS.md)
- [Release history](CHANGELOG.md) and [future improvement backlog](docs/ROADMAP.md)
- [V16.0 validation](docs/validation/VALIDATION_V16_0.md) and [documentation index](docs/README.md)

**Known limits:** browser/host permissions and installed French voices affect speech input/output; Claude cannot score acoustic pronunciation from transcripts. Previous tests used simulated DOM and voice APIs, not a live authenticated Claude session. Optional external pronunciation assessment requires separately configured credentials and may incur usage charges. Never commit those credentials, private learning progress or audio recordings.
