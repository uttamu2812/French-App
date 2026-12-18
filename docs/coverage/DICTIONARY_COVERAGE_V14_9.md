# Parlons V14.9 — Dictionary coverage and validation

## Summary

- Baseline: V14.8 source ZIP. Offline entries: **1,820 → 5,565** (+3,745). Entries include single-word forms, phrases, names and number spellings; they are not all distinct lemmas.
- Vocabulary records: **1,407 → 4,033** (+2,626); older IDs preserved. Existing dictionary-derived vocabulary glosses corrected where applicable.
- All 78 lesson records, A1+ data, lesson dialogues, sound-chart data, original Saison activity data and 69 extra practice sets (1,414 questions) preserved. V14.8 Sentence Recall recording code is byte-identical.
- Dictionary coverage is based on actual resolver output, with exact, component-based and accent-variant matches tracked separately. English instructional text and phonetic/source notation are classified separately, not supplied with invented French translations.

## Coverage by source group

Counts are unique orthographic tokens **within each group**, with overlaps between groups. Groups may contain English, proper names or pronunciations; this is not a claim that every token is French. The original 1,407 vocabulary records are used for the audit baseline. New vocabulary entries derive from the expanded dictionary.

| Group | Unique tokens | Exact | Component | Accent variant | English | Notation | Unresolved |
|---|---:|---:|---:|---:|---:|---:|---:|
| lessons | 1019 | 947 | 71 | 0 | 1 | 0 | 0 |
| lesson exercises | 541 | 467 | 15 | 0 | 59 | 0 | 0 |
| mixed notes | 2877 | 1215 | 50 | 8 | 996 | 608 | 0 |
| vocabulary | 1089 | 1064 | 25 | 0 | 0 | 0 | 0 |
| dialogue | 169 | 160 | 9 | 0 | 0 | 0 | 0 |
| sound examples | 74 | 74 | 0 | 0 | 0 | 0 | 0 |
| mixed exercises | 418 | 244 | 13 | 0 | 161 | 0 | 0 |
| A1+ | 293 | 285 | 8 | 0 | 0 | 0 | 0 |
| workbook | 3454 | 2461 | 227 | 0 | 766 | 0 | 0 |
| sentence generator | 400 | 399 | 1 | 0 | 0 | 0 | 0 |
| Quick Review | 453 | 434 | 19 | 0 | 0 | 0 | 0 |
| sentence rules | 35 | 34 | 1 | 0 | 0 | 0 | 0 |
| question bank | 35 | 28 | 7 | 0 | 0 | 0 | 0 |
| pronunciation | 77 | 77 | 0 | 0 | 0 | 0 | 0 |
| grammar map | 45 | 45 | 0 | 0 | 0 | 0 | 0 |
| regional vocabulary | 13 | 13 | 0 | 0 | 0 | 0 | 0 |
| vocab cards | 46 | 46 | 0 | 0 | 0 | 0 | 0 |
| number tables | 96 | 96 | 0 | 0 | 0 | 0 | 0 |
| sound names | 34 | 34 | 0 | 0 | 0 | 0 | 0 |
| large number examples | 60 | 59 | 1 | 0 | 0 | 0 | 0 |
| number rules | 18 | 18 | 0 | 0 | 0 | 0 | 0 |

**Result:** All inventoried tokens were either mapped by the offline resolver or classified as English/source notation. The 608 source-notation cases in mixed class notes include English-style phonetic spellings, letter patterns and technical cues; they are not missing French words. The cat token in a French question is deliberately English.

## Tests performed

- Actual JS resolver: 24 targeted checks of curly apostrophes, hyphen variants, accented vs unaccented forms, conjugated forms, contextual terms and names.
- All 4,802 token occurrences in 78 lesson examples and cards (excluding the explicitly English word “cat”) resolved.
- Exercised the real Sentence Lab generator in a Node DOM mock: **32,256 combinations** across supported verbs, persons, tenses, question/positive/negative forms, objects and time choices. All 1,645 distinct emitted spellings resolve. This tests dictionary availability, not correctness of every generated sentence.
- Mocked pointer gestures: double-click on an answer button opens lookup without activation; ordinary single click activates; dictionary mode opens lookup without activating.
- Static JavaScript syntax checks on executable scripts, embedded workbook and standalone bundle; embedded JSON verified equal to modular source; original lesson records, exercise data and recording module verified unchanged. All service-worker precache paths exist.
- node test-dictionary.mjs runs the reproducible resolver, generator and gesture mock regression tests.

## Remaining limitations

- This is a full **static course-corpus** audit, not an exhaustive French-English lexicon or professional linguistic review of each definition. Definitions can have multiple senses; some conjugations are shown as a lemma plus grammatical form, and components of contractions or hyphenated phrases may be given rather than a natural whole-phrase translation.
- Imported class notes and supplemental questions contain legacy typos, phonetic artifacts and some malformed French. Selected spelling issues have explanatory lookup guidance; the actual lesson/exercise texts have intentionally not been rewritten as part of this dictionary update.
- Dynamic Claude replies, learner-created words, future imported text and every possible custom generated sentence cannot be guaranteed offline. A user-triggered Claude lookup is available when the Artifact bridge is enabled, with local caching for new suggestions. Suggestions are marked as such and verification is recommended.
- Headless Chromium could not launch because its executable was absent in the workspace. Browser layout, native selection behavior in dropdowns, microphone, Canadian French voice availability, IndexedDB and the live Claude Artifact bridge were not tested this turn. Native select options may require the Dictionary search field rather than double-clicking the open list. The new HTML is larger; Claude Artifact acceptance is unverified.
- Exact dictionary entries take precedence over accent alternatives. Some isolated letters or homographs can have multiple interpretations. The dictionary does not replace human context or a professional dictionary.

## How to use

Double-click a French word in visible course text. The dialog includes its meaning, base form where applicable, audio and smart revision. Toggle Dictionary in the header for click-to-lookup mode inside question controls; close the search dialog, select a word, and disable the mode before answering. Use Alt+D to open a manual search. The browser will use its available French voice; the app preferences remain fr-CA first.

## Deployment

Deploy the complete project ZIP contents to the existing GitHub Pages root. The service worker cache version is bumped to v14-9-dictionary-1; if an older cached view persists, reload after updating and close/reopen the app. Progress keys are unchanged. Export progress before redeploying as a precaution. Claude AI is optional and remains restricted to its existing Artifact bridge; no paid provider or API key added.
