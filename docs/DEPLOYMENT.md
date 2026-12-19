# Hosting and troubleshooting

## Static site

The repository root is the static site. Keep `data/reading.json` and `modules/reading.js` with `modules/basics.js`, `modules/basics-data.js` with `modules/question-data.js`, `modules/questions.js` and `modules/question-formation-data.js`, `modules/question-formation.js` with the other V16.5 assets. Keep `index.html`, `app.js`, `styles.css`, `studio.js`, `modules/`, `data/`, the workbook, manifest, icons and service worker together. Paths are relative, so GitHub project-site subpaths are supported. For GitHub Pages select the repository root of the appropriate publishing branch (currently the code is on main); for Cloudflare Pages publish the static root with no mandatory build command. Check your existing provider settings before changing branches or directories. This repository's verification workflow does not deploy anything itself.

Run `npm run build` and `npm test` before merging a functional release. When runtime source/content changes, update `CACHE_VERSION` in `sw.js` and its `APP_FILES` list for new assets. If an old version is still visible, reload and check the service-worker update first; do not clear all site data without backing up learning progress.

Local development: serve with `python3 -m http.server 8000` and use localhost. Browser microphone and Service Worker features are secure-context dependent. Host HTTPS is required for normal remote use.

## Claude mode

Upload the generated `Parlons_Claude_Artifact.html` into Claude and ask for an AI-enabled Artifact. Allow AI access when offered. The app's Claude host bridge does not exist on an ordinary static site, so hosted offline modules can still work while dynamic Claude AI does not. Claude usage/availability, embedded permission policy and browser support differ; no unlimited API or guaranteed live operation is promised.

Don't paste or commit a real API key into HTML/JS. The browser uses French-Canada voice preference where supported, falling back to available French voices. Raw audio recording is separate from recognized text.

## Microphone diagnostics

1. Use HTTPS/localhost in a compatible browser. Allow the website microphone in browser settings and OS permissions; check the selected input.
2. In Camille's speaking partner open **Microphone check**. This attempts the browser recording API and releases the diagnostic stream.
3. If browser recognition is blocked, try the available Claude host dictation fallback. It is transcript-only, may need manual stop, and cannot capture an original recording.
4. Use manual Speak, Host mic, or typing when hands-free restart is blocked. Compare recorded audio/references where real capture is supported.
5. Speech-to-text matching and Claude text feedback cannot evaluate acoustic pronunciation, rhythm or phoneme accuracy.

## Existing Workers

- `backend/` contains a separate existing Cloudflare REST AI Worker and `wrangler.toml`; its path/configuration are intentionally preserved. It is not the current Claude-only Artifact bridge. Do not change or deploy it as part of a frontend-only release.
- [Optional pronunciation Worker](../optional-pronunciation-worker/README.md): acoustic scoring service using Azure Speech, disabled by default. Requires a configured HTTPS Worker and separate secure credentials; verify available quota/cost. Audio is only sent on explicit assessment action.

Keep provider/Worker secrets in their own secure environment configuration. Do not commit secrets, change origins without reviewing CORS, or automatically deploy either Worker.

## Acceptance checklist

- Verify same-origin existing progress and backups before replacing files.
- Open static index and Claude candidate separately; confirm correct version.
- Switch A0–B1, verify lesson filters, questions, daily batch, weak area and progress navigation.
- Check desktop/tablet/mobile, light/dark mode, keyboard access.
- Exercise offline reload, service worker upgrade, normal/slow reference audio, mic and record/replay.
- Test real Claude only in the compatible host; manually test optional acoustic service only if configured and authorized.
- Document failed and unperformed tests. The existing mock-based checks are not evidence of live provider connectivity.
