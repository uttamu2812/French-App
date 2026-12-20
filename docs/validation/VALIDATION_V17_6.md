# V17.6 — Conversation Question Bank

## Scope
- All 160 existing question intents across 16 topics, 480 question styles, 640 level forms, 320 earlier forms, 160 reply sets and 16 original guided practice scenarios preserved.
- Q&A reference orders all 160 IDs exactly once in 40 short situations, with next exchanges underneath. Three alternate questions share the same reply options; no redundant follow-up column.
- Short/full/expanded and optional negative replies remain available; B1 wording retained. Nine expanded reference-only replies remove reciprocal question tails; original practice models, matching and progress remain unchanged.
- Per-question, per-reply, single-exchange, scene and page audio; three-style Q→A pairs or continuous current-level Q→A. Existing pause/repeat/scroll, Stop, English toggle, search and review controls remain.
- No new dependencies/assets or external provider. Stable IDs, storage keys, schemas and 78 lessons preserved.

## Automated validation
- `npm run build` rebuilds both generated HTML files; `npm test` checks freshness, existing functionality, all question/style/reply data, dictionary token mapping, all 160 dialogue IDs without duplicates, correct topic groups and exact normal/slow simulated speech queues, active-level reply, stop, filter, English visibility and hidden-answer practice.
- Responsive Chromium CI covers six viewport widths (320, 390, 430, 768, 1024 and 1440 px), including Q&A layout, 3 styles with audio controls, order, level highlight, English toggle, answer practice hide/reveal and existing routes. See the PR's GitHub Actions results for pass/fail and screenshots.
- Real auditory quality/device fr-CA voice, actual microphone permission/recording and authenticated Claude host are not verified by these tests. Continuous mode is curated offline reference playback, not a simulated multi-speaker AI or acoustic assessment. A2/B1 sample replies use the same expanded reference text.
