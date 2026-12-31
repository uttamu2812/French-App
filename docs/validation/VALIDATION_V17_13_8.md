# V17.13.8 — À, de, en & contractions

## Scope

- Added one shared Quick Guide topic, independent of the global study level. Eight tables (66 rows, 100 playable bilingual examples) distinguish choosing the meaning from choosing a noun's article, all four contraction patterns, dual uses of du/des/de la/de l’, bare de/d’, quantity, negation and the être exception, geographic expressions, en/dans/à/chez/sur, verb collocations and en/y pronouns. Canadian examples include Toronto, Canada, Québec province versus Québec City.
- Six direct contextual shortcuts lead to existing article, partitive, preposition and negation lessons or article/preposition practice. The existing eight topics, 78 lessons, Important Vocabulary and saved progress are unchanged.
- The four-column contraction chart keeps the reference noun visible on horizontal scroll. All examples reuse the existing French audio controls and offline dictionary. No new dictionary entries or progress/schema migrations were needed.

## Validation

- Targeted Quick Guide tests passed: 9 topics, 35 tables, 44 valid direct shortcuts, 1,625 French token instances resolved offline, 615 playable cells. Assertions cover all four article rows, dual meanings, de/d’ exceptions, geography, en/dans time contrast, pronouns, and articles versus object pronouns.
- Embedded standalone shell checks verify the added topic and every direct lesson/practice route at both ends of the level path with unchanged exercise progress. Full regression suite and generated artifact freshness checks run through `npm test`.
- Expanded real-browser responsive scenarios at all existing viewport widths: active topic, eight tables, example visibility, sticky chart header and narrow horizontal scroll, all lesson/practice shortcuts. Local browser executable is unavailable in this environment; GitHub Actions browser validation pending. Real audio voice/quality and microphone access are not tested by the reference-only change.
