# Parlons V16.7 — Question Bank: Polite Styles validation

Base: V16.6 PR branch commit `b17ad737b6f9469b8010729bab65ff1c56c5a7a6`.

## Changes
- Question Bank defaults to same-meaning three-style comparison (everyday speech, est-ce que, inversion). 96 intents, six per each of 16 existing topics, 288 style examples and 384 distinct active level forms. The 16 new intents add why, who, time, travel and other everyday question types.
- Direct address uses vous (including conjugation, reflexive, possessive and inversion forms). Natural je/on/il and other subjects are retained. Some nominal/subject questions use equivalent natural paraphrases rather than a mechanical grammatical inversion. Formation guide direct-address examples now use vous while its pronoun selector still supports tu.
- Current-level practice uses A0 spoken, A1 est-ce que, A2 inversion, B1 nuanced question. Earlier examples remain accessible in a dedicated reference view; all are accepted for recall.
- Normal/slow audio on every variant, English toggle, searchable topics, page playback (everyday wording in 3-style display), three-style/current/level/earlier reference views, repeat-later and practice. Only active level evidence changes progress.
- Four dictionary entries added (fêtez, disposez, recherchez, rechercher); reflexive elided inversion such as s’arrête-t-il resolves via its component words.

## Passed automated checks
- `npm run build` and `npm test`: all tests passed, generated source matches, cache paths valid, 64 level/module DOM-stub renders.
- Question-bank test: 96 IDs, 16 topics, 288 three-style examples, 384 unique active level models, all 320 old models retained and 4,040 mapped French token occurrences across active + old models. Test covers alternate answer matching, no answer leakage before recall, dictionary resolution, default polite wording, filters, reference views, normal/slow audio targets, audio gating, local recording/transcript mocks, review and level-separated restore.
- Compared V16.6 data directly against V16.7: every original ID, topic, English intent and all four original forms retained exactly; each older model is still accepted. All previous 10,172 dictionary entries unchanged; 10,176 entries in new dictionary. No progress schema changes; 78 lessons and all other modules retained.
- Formation regression: 137,904 parameter cases, 35,216 distinct generated French question forms, 2,775 distinct mapped tokens, 122 three-style reference comparisons; 30 guide examples retained by intent.

## Limitations
Live desktop/mobile layout, actual speech synthesis/microphone, offline browser reload and authenticated Claude are not verified in this environment. Simulated audio and DOM checks are not browser visual validation. Dictionary checks establish resolution, not exhaustive linguistic sense verification. Style triples are curated for natural expression of the same intended question, not literal word-for-word equivalence in every case. Original tu examples remain available by design, not the default. No additional AI/provider dependency or paid credentials.
