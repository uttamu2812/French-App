# V17.12 — Two-speaker Q&A and background listening

## Scope and behavior

- Continuous Q&A and Question Bank model/reference audio share independent question and answer voice settings. The native speech voice list is filtered to French, Canadian French prioritized, with recognized synthetic voice names used only as gender preferences. Two distinct voices are selected when possible unless explicitly set to the same one. Actual available names/locales and fallback are displayed. Preview/swap, normal/slow speed, and local preferences are included.
- In listening-only Continuous Q&A and Question Bank reference playback, tab visibility no longer cancels the queue when background listening is enabled (default). Hidden-page microphone and recording exercises are still cancelled. Explicit stop/pause, application navigation, page unload, level changes and competing speech stop the queue. Screen wake lock is optional and requests only while playing in a visible secure/supported page; release on pause/stop, hidden page or finish.
- Continuous Q&A saves the next confirmed line, repetition, stable pair ID and options locally. Restores paused; no autoplay on reload. Resume replays an interrupted line, not an unconfirmed line completion. Question Bank reference playback can continue when hidden, but does not persist its page queue after reload.
- Browser TTS, timers and processes may be throttled or suspended by operating systems, especially on locked phones. Wake lock prevents automatic locking only when supported and visible; it cannot force audio through a manual screen lock. No audio file or native background service is created. No provider, AI key, or cost added.

## Validation

- `npm run build` regenerated both HTML derivatives; `npm test` covers the existing 78 lessons, 500 question intents, 1,500 styles, 396-pair data, workbook, dictionary, progress, and new speaker/player tests.
- `test-question-audio.mjs` verifies voice filtering, regional priority, chosen/same/missing voices, preview and swap, normal native adapter inputs, background continuation with mocked speech, completed-line checkpoint restore, no autorestart, interruption and error handling, stale callback cancellation, external audio and route/microphone safeguards, and wake lock request/release/denial/race handling.
- `test-shell.mjs` checks actual generated Artifact dispatch of two distinct mock Canadian French voices and swaps.
- Responsive Chromium scenarios include voice selectors, preview, swap, background and wake-lock controls at the six existing viewport widths. Local Chromium launch failed (missing executable). The browser CI job must verify layout and mock wiring. Genuine installed voice quality, physical-device screen lock, real audio and Claude are not tested here.
- Existing source data is unchanged. Preferences/checkpoint use a separate browser-local key and are not proficiency evidence or exported learning progress.

## V17.12.1 — Dialogue styling

- Separate question/answer semantic classes, role labels, tinted cards, active line state, and responsive stacking. Theme colors follow existing light/dark palette. Upcoming pairs and all model replies use the same roles; hidden practice answers remain hidden.
- New mocked assertions cover role classes and playing indicators, and responsive test scenarios verify computed role colors in both themes. Real-device/browser limitations remain as above.
