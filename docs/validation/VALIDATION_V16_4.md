# Parlons V16.4 — Everyday Questions and unified study level

## Release scope

- 80 stable question intents × 4 distinct, curated A0–B1 phrasings = 320 question forms, 16 everyday topics, five intents per topic. English is a communicative intent, not always a literal translation. Levels are suggested complexity/register, not official CEFR classifications.
- Reference bank contains questions only. Previous mixed lesson drills remain under Sentences → Write → Lesson drills; Sentence Recall remains under Sentences → Quick Review → Sentence Recall, including daily batches and local voice playback. Existing storage and IDs retained.
- Single top-level level selector across every view, including desktop; review scope/reference controls do not change the global level. A0 Basics, the shared A1 workbook and full Foundations reference remain available independent of study level.
- Question-bank search, topic filters, optional level comparison, normal/slow individual and page audio, listening choice gate, curated alternative question matching, local recording/deletion, optional speech-to-text/Claude feedback, separate per-level progress and Weak Areas links.
- Preserve 78 lessons, 44 reading passages, 128 Basics entries, 10,125 previously mapped dictionary keys and 4,346 earlier vocabulary records. Add 44 dictionary keys (10,169 total) and 19 new vocabulary records (4,365 total).
- 1,827 French token occurrences in 320 curated question forms resolve through offline dictionary without unresolved variants. This is content coverage, not a guarantee of all possible French terms or senses.

## Verified automated checks

Run `npm run build && npm test`. All scripts, generated HTML freshness, offline asset paths, coverage and regression tests passed.

- Question bank: stable IDs, each form is a question, four distinct forms per intent, topic/search interface and comparison, per-level scope, playback normal/slow callbacks and canceled callback protection, listening unlock and scoring, transcript/typed curated model matching, separate self-rating evidence, mock real audio recording/replay source/delete, local persistence, and level isolation. No unsupported alternative phrasing is automatically marked incorrect.
- Standalone DOM-stub app navigation: 64 views at A0/A1/A2/B1, one global selector with four buttons in each view, none in sidebar or nested controls, Questions excludes legacy mixed lesson drills / sentence recall, Sentence Recall route, relocated lesson drills.
- Existing dictionary, Foundations, guided study, level readiness, recording, dialogue partner, hands-free, Basics, Reading, pronunciation client and optional Worker tests passed.

## Limits and manual testing

Actual browser visual/layout, offline reload in a deployed browser, microphone hardware/permissions, audio playback quality, installed fr-CA voice and authenticated Claude Artifact integration remain manual. Chromium executable is unavailable in this execution environment. Speaking self-ratings and transcripts do not measure acoustic pronunciation. Claude only runs when the existing compatible host grants access; no additional provider or paid dependency was added. New question progress is browser-local.

Recommended manual checks: desktop and mobile study level switch in every tab; Questions comparison at A0/B1; topic/date/time filtering; normal/slow model playback; listening choices; record, play back, delete; move between Questions and Sentences while audio is active; daily sentence batch; old lesson exercises, and existing progress after reload. No Worker changes.
