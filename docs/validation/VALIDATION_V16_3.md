# Parlons V16.3 — Reading workspace and Basics

## Scope and counts

- 44 graded passages (11 A0, 16 A1, 11 A2, 6 B1); 349 bilingual text groups; 93 comprehension checks.
- All 40 V16.2 passages retained. Four new introductions use the fictional name Arjun with the supplied background, appropriately simplified or expanded by level. Details are user-supplied; ages and duration are fixed in the example rather than auto-updated.
- 128 starter entries: 24 verbs, 32 nouns, 20 adjectives, 32 common phrases, 20 numbers & colours.
- 78 lessons; 10,125 dictionary keys, 4,346 vocabulary records. 16 dictionary additions and 80 vocabulary additions.
- All 3,290 French token occurrences in graded passage titles/text and 373 French token occurrences in the Basics words/examples resolve through the offline lookup resolver without the unresolved-variant result. This is not a claim that every possible French word is mapped.

## Automated validation

Run `npm run build && npm test` from the repository root. Source/build consistency, JavaScript syntax, cache inventory, previous lesson/content inventory, existing tests, new Basics tests and new reading tests pass. Artifact startup and 64 level × module navigation views pass in a DOM stub.
- Reading: per-level selector/resume, quick intro access, English toggle, continuous display, collapsed library, full and line audio callbacks, slow playback, stop/cancel, answer concealment, quiz feedback, correct/incorrect evidence, recordings with mocked recorder, personal text and progress restore.
- Basics: normal and slow audio callbacks, example playback, stale callback handling, self-rated confidence, separate checked listening with answer gate, local mock recording/replay source and deletion, review filter, persistence.
- Existing guided path, readiness, dictionary, Foundations, conversation, hands-free and optional pronunciation Worker regression checks retained.
- Old lesson, vocabulary and dictionary entries, and all 40 reading passages verified unchanged; new additions are additive.

## Manual validation and limitations

The environment has no working Chromium executable; real browser visual checks, real voice quality, microphone permission, playback, Claude Artifact connectivity and device-specific wrapping still need manual testing. Automated DOM and audio tests are mocks, not live audio or speech scoring. Canadian French is preferred by the existing speech synthesis code, falling back to an installed French voice. Basics' confidence buttons are self-ratings; no pronunciation score is inferred. Clips stay session-local and are not uploaded or persisted. The fictionalized introduction retains the background as requested; the name alone does not fully anonymize those details. The release does not deploy or change the Workers or activate multi-provider AI.

## Suggested desktop/mobile checks
Open Practice lab → Reading & Listening at each level, choose My introduction, toggle English and continuous text, play full/slow, check the listening gate, use the passage browser and next/previous. In My learning → Basics, try each category, listen at normal/slow speeds, record/stop/replay and check listening meaning. Try More/Today on mobile. Check existing progress after reloading.
