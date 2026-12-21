# V17.6.6 — Similar French sounds

## Content and preservation

- 40 curated comparison groups, 90 distinct forms. Cumulative scope: A0 17 groups, A1 34, A2 39, B1 40.
- Each member has an English meaning, broad IPA, an approximate English-style cue, and an original French/English example. Notes explain the vowel, consonant, ending or grammatical sound contrast. Regional realizations and mergers may vary; these are teaching cues, not acoustic measurements.
- 74 existing canonical vocabulary IDs reused; 16 added (4,474 canonical entries). Ten dictionary entries added (10,565 total). Exact offline entries for all 90 forms; every token in the examples resolves offline without an English, notation or variant fallback.
- Direct baseline comparison: all 78 lessons and every other original content field unchanged, all 4,458 original vocabulary records identical and all 10,555 previous dictionary entries identical. Existing cognate IDs unchanged. Homophones module unchanged.
- Existing progress/favorite IDs, storage schema and audio flow retained; no external AI service added.

## Automated validation

- `npm run build` and `npm test`: passed. Full test suite includes generated Artifact parity, module syntax, PWA asset inventory, all previous content tests, 64 shell renders across A0–B1 and five stages of all 78 lessons.
- New tests verify group scope, distinct pronunciation metadata, exact lookup and example tokens, whole-group bilingual search, page navigation, separate selection from Homophones, normal/slow audio dispatch, contextual dictation (including distinguishing mari and marié), preserved favorites and stored progress.
- Six-viewport responsive browser workflow extended with the new filter, three-member group, audio icon counts, whole-group search and practice. Local Chromium launch attempted (bundled browser absent, system Chromium executable missing). Live browser run remains pending GitHub CI. No claim of real audible voice/acoustic quality or live Claude verification.

## Deployment

Generated standalone Artifact and modular static website rebuilt; service-worker cache version bumped. No new storage schema. Ready for review and publication; changes are local until pushed.
