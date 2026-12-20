# V17.0 — Learning Academy, initial curriculum release

## Implementation and content scope
- Preserves 78 source lesson IDs and order; presentation groups all 78 by level/topic with a stable-ID map, a consistent lesson workspace, bilingual audio, section resume and separate assessment results.
- 24 expanded guides: all 10 A0 lessons, 13 A1 priority lessons (articles, partitives, gender/plurals, prepositions, pronouns, possessives, adjectives, question words/formation/groups, negation, core verbs, -ER spelling changes) and the A2 present-tense -IR/-RE/irregular comparison. 337 bilingual model entries and 106 authored rule checks. Additional recognition assessment items are generated from unique model meanings; ambiguous same-French/different-English items are excluded.
- The 54 remaining guides retain original content in the new structure, explicitly marked “expansion pending.” This is the first release, not completion of the entire A0–B1 rewrite.
- Separate reference stage retains original source notes and number lab; historical transcription/formatting issues may remain in the clearly labeled archival references rather than the new primary learning guide.
- New comparison charts explain definite/indefinite/partitive/contracted articles, l’/de l’/d’, ordinary negative and quantity patterns, être exception, regular and spelling-changing forms, pronouns and gender agreement. Deeper tense comparison links to existing Foundations.
- Nine new dictionary mappings, four new vocabulary entries; the new model/correct-check/audio-table token audit covers 1,130 token occurrences, all resolve through exact or supported composition (no variant-only matches).
- Old local progress keys and data retained. The Academy uses separate versioned local data and an optional field in the existing backup; restoring older files does not delete Academy data. No change to Claude-only architecture or 78 lesson IDs.

## Validation
- npm run build; npm test (including new test-academy.mjs and expanded test-shell.mjs).
- Verify all 78 lesson IDs exactly once in the curriculum, correct cross-reference targets, every A0 guide expanded, bilingual models, audio controls, answer concealment, no duplicate credit for repeat clicks, explicit assessment completion, level isolation, resume, backup import, and all 78 standalone lesson views across the five primary stages.
- Retain existing full regressions for Questions, Foundations, sentence, reading, guided, hands-free, dictionary and level progress.
- Actual browser rendering, microphone, installed fr-CA voice, and authenticated Claude are not verified by the automated DOM/voice mocks. The local Chromium wrapper lacks its executable in this environment. Responsive CSS is implemented, but physical-device/browser visual checks remain manual.
