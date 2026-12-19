# Parlons V16.6 — Question Style Comparison validation

Base: V16.5, GitHub main commit `ed874ab9a258ef772610290d98a4057e4f3c3d51`.

## Scope
The existing Questions → Formation lab → Build a question → Same meaning, different question styles (3) section now has a responsive bilingual table. The default comparison contains 122 compatible verb/question-pattern pairs (28 verbs): 14 who (including à qui and avec qui), 13 what, 16 why, 20 where, 19 when, 9 how, 28 yes/no, and one each which, how many and how much. Every eligible row provides everyday speech, est-ce que, inversion and normal/slow audio using the existing Canadian French preference. Filters let the learner compare all verbs, the selected builder verb, or an individual verb and question family. The first page includes all six WH families; 12 rows per page. The builder's pronoun, tense and agreement apply to reference rows. With je, the third cell explicitly notes that inversion isn't generated. Only compatible templates are provided, not every mathematically possible word/verb combination. Subject-who questions remain in the existing guide.

## Automated validation (passed)
- Rebuilt both generated HTML versions with `npm run build`; `npm test` passed including freshness, syntax, static cache paths, data and module regression tests, and standalone DOM-stub startup/navigation across 64 level/view combinations.
- Formation test: 137,904 supported parameter cases, 35,216 distinct generated French question strings, 2,775 distinct dictionary-resolved tokens (no fallback variant entries), and 30 original guide patterns. All 122 comparison rows checked across 9 pronouns and 6 tenses, English meaning and same subject/tense across each row's styles, filters/pagination, no-match messaging, audio speed and target text, explicit je handling.
- Explicit model checks: Vous parlez à qui ? / À qui est-ce que vous parlez ? / À qui parlez-vous ?; Vous travaillez avec qui ? / Avec qui est-ce que vous travaillez ? / Avec qui travaillez-vous ?.
- Compared every old practice deck record against V16.5 by ID and state: A0 33/33, A1 86/86, A2 108/108, B1 108/108 preserved. Additional compatible prompts yield 33, 98, 122, 122 prompts by active level. Existing storage schema and keys are unchanged.
- Original 78 lessons, 80 everyday intents (320 level-specific question forms), 44 reading passages, vocabulary, dictionary, workbook, Claude-only integration, local progress and Weak Areas are unchanged. No new network dependency. SW cache version updated.

## Limits and manual checks
No live browser layout check was possible in this environment (Chromium executable absent). Actual Canadian French TTS/voice availability, microphone, offline reload after deployment, and authenticated Claude Artifact remain manual checks. Audio/event results are simulated; automated dictionary resolution is not a full semantic audit, and template English/French wording is not individually human-reviewed for all 35,216 strings. No provider credentials or recordings are included.
