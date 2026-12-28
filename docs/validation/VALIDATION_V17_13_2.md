# V17.13.2 — Local B1 exam practice profile

## Scope and preservation

- Existing fixed-B1 TCF Canada Task 1 module: all six themes, 42 stable question IDs, full introduction, model answer reveal, normal/slow French audio, temporary original voice recordings, timed simulation and self-rating.
- New optional JSON import, schema validation, sample/personal switch, removal, restored local profile after reload, and context-specific dictionary overlay. The public reading biography and public exam models are unchanged. No real learner profile, family information or recordings are included in this repository.
- Added 31 offline French dictionary entries and 11 general vocabulary rows, reusing the existing runtime cognate for créer. The private delivered profile passed validation and all 343 distinct French surface tokens resolve via the offline dictionary or its own local glossary. This is token coverage, not a guarantee of contextual translation accuracy.
- All 78 lessons, prior content IDs, existing progress keys and backup schema remain intact. Profile text and glossary are separate from the general progress export. The app remains Claude-only with Canadian French speech preference and English guidance. No new paid services or server changes.

## Verification

- `npm run build` and `npm test` passed (all automated checks). The synthetic profile fixture tests all 42 answer reveals and audio calls, profile reload/toggle/deletion, invalid imports, hidden models during the timed interview, local glossary scope, and transcript-free progress backup.
- Existing regression checks cover the 78 lesson IDs, workbook, question bank, continuous play, dictionary, vocabulary, reading, progress migration, AI conversation and offline asset paths.
- Added browser assertions for profile import, reveal and removal at responsive widths. Local Playwright execution was attempted but the installed Chromium wrapper lacks the actual browser executable. GitHub Actions responsive-browser results must be checked before merge. Real microphone, speech quality, device-local storage availability and authenticated Claude feedback require manual verification.
- Profile data is browser-local, not encrypted; keep the JSON private. Browser speech recognition can use vendor services and explicit AI feedback or context requests can include selected personal text. The timed practice is not an official test or NCLC score.
