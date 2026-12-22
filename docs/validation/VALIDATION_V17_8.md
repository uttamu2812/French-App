# V17.8.0 — Vocabulary Mastery validation

## Scope

Based on V17.7.0 (main commit 673b79da7ac18196b219f7ea28bbb04398fc0c0e). The shared Vocabulary library replaces mandatory global level scoping with an optional local CEFR filter. The five primary vocabulary views are Library, Daily Practice, Wordbook, Word Connections and Smart Revision. Original list/cards/quiz, free practice, grouped cognates, homophones, similar sounds, similar expressions, and Claude sentence/context coaching remain reachable.

## Inventory

- 78 canonical lessons, 10,985 stored dictionary entries and 4,606 canonical stored vocabulary records are unchanged from V17.7. Runtime enrichment produces 11,349 dictionary entries and adds 160 cognate entries and 10 regional entries, yielding 4,776 library entries before personal additions.
- 171 essential entries matched in the canonical/enriched data. This is a curated high-utility collection, not a corpus frequency ranking.
- 24 curated relationship sets and 66 existing vocabulary topics. Topic group membership is not a claim that words are synonyms. Relationships use the existing entries; ambiguous forms without a supported sense were omitted.
- No lesson, workbook, dictionary or reading JSON edits; no external service or credentials added.

## Validation

- Generated both HTML variants with the canonical builder and verified build freshness.
- Full dependency-free regression suite: pass. Includes all 78 lesson stages, 64 level/module shell renders, earlier dictionary coverage, question/dialogue audio, grouped vocabulary, Basics, guided learning, pronunciation mock checks, and prior stable content IDs.
- New tests: independent library filters, curated group inventory, planning only previously studied due words, canonical ID-based daily batches, learn/recall answer hiding, listening playback-completion gate, single grading, recorder lifecycle with a simulated recorder, stale audio callback suppression, self-rating isolation from checked scores, optional Claude context feedback with mocked response, favorites and collections, export validation and session restore.
- Progress-file envelope verified in artifact DOM test: includes vocabulary; invalid schema is rejected; previous files without a vocabulary property remain compatible.
- Added browser smoke scenarios for the new Daily Practice, Connections and Smart Revision screens at the existing six desktop/tablet/mobile widths. Actual browser launch could not complete in this executor because the Chromium wrapper points to the missing /usr/lib/chromium/chromium binary. Layout, device microphone, actual fr-CA speech voices, authenticated Claude and service-worker runtime caching require browser CI or real-device confirmation.

## Intentional limits

Daily practice checks exact normalized model answers or taught English alternatives; context and pronunciation are self-rated, with optional Claude text feedback only. No acoustic pronunciation score is claimed. Playback depends on browser-installed speech voices; microphone clips are ephemeral and not included in backups. The daily stage shows the word before new-word recall, while review remains answer-hidden until submitted/skipped. New batches skip already studied words unless due, and prior wordbook/checked history IDs remain unchanged.
