# V17.4 validation — Guided-first, Responsive Learning & Cognates

## Verified locally
- `npm run build`, `npm test` passed; generated standalone matches canonical sources, scripts parse, offline asset paths present.
- 64 artifact DOM-stub module/level renders, all 78 lessons × five stages, original assessment and resume behavior.
- New shell assertions cover guided-first dashboard, reference disclosures, eight-item Basics batch, unified Progress navigation, scoped mobile menus, contextual AI panel and expandable vocabulary.
- Existing suites pass: 347 Basics entries and original 128 IDs; 160 question intents, 480 styles and 640 level models; 44 reading passages and 93 comprehension questions; 78 lesson guided coverage; Foundations conjugations, audio sequencing and recall; dictionary mapping; readiness, local records/exports and voice/Claude/Worker mocks.
- Original canonical data and existing module data files unchanged from V17.3; additive cognate data module. No new progress key or migration; original lesson, recording and workbook engines preserved.

## Cognate vocabulary validation
- 392 distinct classified entries (322 true, 70 false/partial), 115 bilingual examples, every false/partial friend with a contrast and example. English-friendly hints for all 392 entries; notes about approximations and French nasal/rounded sounds.
- Runtime vocabulary increases from 4,376 to 4,536: 232 existing IDs reused and 160 new deterministic IDs. Existing rows, dictionary English meanings/IPA and favorite/skill history checked unchanged; 376 added dictionary keys, all 1,056 French headword/example token occurrences resolve through the offline dictionary.
- Actual Mastery handlers tested in mocked DOM: A0 true (96) and false (19) counts, mutually exclusive filters, English lookalike search, compact hints, normal/slow French audio dispatch, false-friend recognition practice and Weak Areas evidence. All four recommendation levels have both categories.
- Pronunciation respellings are approximations, not IPA; the actual installed fr-CA voice and pronunciation accuracy must be checked by ear. This is a curated starter collection, not every cognate or a ranking of corpus frequency; other vocabulary hints remain as before.

## Browser coverage
The local Chromium wrapper has no executable browser binary; no local visual or real-device test is claimed for V17.4. PR CI includes a separate actual Chromium run at 320×568, 390×844, 430×932, 768×1024, 1024×768 and 1440×900. It navigates Learn/Practice, all main routes, Progress subviews, lesson and tense comparison, partner, settings/theme and reload; checks page overflow and JS errors; saves screenshots and JSON metrics as workflow artifacts. The script parses locally, but the workflow results are pending until run. Screenshots require visual review; absence of root overflow does not certify every interaction or accessibility.

## Still to verify manually
Real phone Safari and Android Chrome; whether installed fr-CA speech synthesis and all reference audio sound correct; actual microphone permission, recording/playback and hands-free conversation; Claude-enabled Artifact availability and actual correction. Audio and AI tests locally use mocks. Optional pronunciation service unchanged. Review all responsive comparison tables and long content at high font sizes and dark theme.

## Scope
This release retains all modules and progress. It changes defaults and discoverability, with additive vocabulary content and support for accepted listed English alternatives in recognition. Original lessons and assessment engines remain intact. Reference pages remain reachable. No claim of complete French dictionary coverage, certified CEFR attainment, or 78 fully rewritten lessons is made.
