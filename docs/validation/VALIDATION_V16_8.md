# Parlons V16.8 — Three-style Question Bank page playback

Base: V16.7 main merge commit `7d3650f372fa11a718b159f32bbcb4a1cd4fdc2f`.

## Fix
The Question Bank's three-style Play Page action previously passed only the everyday style to the playback engine. Now both Play page (3 styles) and Slowly (3 styles) queue everyday speech, est-ce que and inversion for each visible question, in row order. The current style is highlighted. A single utterance still plays only its requested wording; current-level playback outside the three-style comparison is unchanged. Only completed active-level wording increments existing heard evidence. Stop, filter/search changes, paging, level changes, navigation and speech errors prevent stale callbacks or delays from continuing the queue. Data, dictionary, progress keys and all 78 lessons are unchanged.

## Validation
- `npm run build` and `npm test`: passed, including generated artifact freshness and 64 DOM-stub level/view renders.
- Simulated complete 20-row normal page (60 utterances), six-row filtered slow page (18 utterances), exact order and speed, page bounds, per-style highlighting, no duplicate active-level heard evidence, stop before/after speech completion, cancellation on search, error termination, and unchanged current-level playback. Existing individual audio, recall/listening gates, recordings, dictionaries and all other automated tests passed.
- Service worker cache version updated to v16-8-question-page-playback.
- Actual browser layout, voice playback, microphone/Claude access and live deployment remain unverified; timer and speech completion tests use mocks, not real speech synthesis.
