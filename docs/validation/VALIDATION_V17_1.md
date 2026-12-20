# V17.1 — Shared Basics validation

## Scope
- Existing 128 starter entries retained with unchanged IDs, French/English and examples; 219 new entries (347 total) in 11 categories. Alphabet includes all 26 letters, 13 accented characters, and 7 sound combinations with model words. Numbers cover 0–20, tens through 100, 1,000, weekdays, months and time/date examples; complete number rules stay in Lessons. All 78 lessons, the 24 expanded Academy guides, other modules and Claude-only integration remain unchanged.
- Basics has no global level picker; it is shared and accessible through the existing menu. The current selected level remains intact outside Basics. Shared stats show playback coverage, self-rated speaking, checked listening and recording attempt counts; new Basics activities do not write A0–B1 activity/evidence or Weak Areas. Prior historical records are unchanged.
- All model entries have audio; letter/accents use spoken names, sound combinations have sample-word audio, and rows with examples support individual and sequential example audio. No new speech synthesis backend or acoustic scoring.
- Local progress retains `parlons-basic-v1`, uses explicit stable-ID migration, includes optional main-backup field. No audio bytes in progress JSON. Six vocabulary records and 16 dictionary entries added.

## Automated validation
- `npm run build` regenerated both HTML versions. `npm test` passed, including build freshness, JS syntax, cache inventory and all regression tests.
- Basics: 347 items/11 categories, 128 old IDs and texts, all 1,027 token occurrences in model text/examples/audio names resolved offline by exact/normalized/composition lookup (no approximate variant). This does not establish all possible dictionary meanings or perfect TTS pronunciation.
- Tests verify legacy resume migration (questions/colours), listening answer gate, normal/slow letter/word audio requests, sequential example/conversation requests with callback cancellation, recorded clip mock, confidence and check counters, difficult review, valid and invalid backup import, local restoration and no level progress/evidence writes.
- Standalone smoke test covers all 64 level/module combinations, no selector on Basics, unchanged level selection and shared confidence across level switches, separate shared Basics card on every level progress screen; all 390 Academy lesson-stage renders remain successful.

## Manual checks remaining
No usable local Chromium binary (launcher only) or authenticated Claude environment was available. Actual visual layout, speaker/voice availability, pronunciation quality, microphone permissions, real audio recording and playback and PWA reload remain manual checks. Audio selection/callback and recording tests use mocks; no real phoneme accuracy or CEFR proficiency is asserted.
