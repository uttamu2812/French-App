# Parlons V15.1 — Compact Foundations & audio

Base: V15. Existing learning content, dictionary, lesson IDs, user-progress storage keys, and all modules retained. Changes are confined to the Foundations interface, audio integration, shared shell behavior on its route, scoped styles, release metadata and the service worker cache version.

## Changes
- Main learning area spans the desktop width after navigation; Camille opens as a floating optional panel so it does not compress the conjugation grid.
- Compact inline progress statistics, topic/mode controls, smaller spacing, aligned reference entries, optional grammar rules, and a six-tense grid with sticky pronoun column. Small screens can scroll the conjugation table; reference entries stack responsively.
- Individual play buttons for all 54 cells in the full table (9 pronouns × 6 tenses), each selected infinitive, and sequenced playback by row, column or complete visible table. Slow and stop controls use existing Canadian French speech synthesis and global rate settings.
- Reference audio for each adjective variant, every French entry and completed sentence. Audio on visible multiple-choice options, tense/pronoun transformation cues and blank grammar prompts; playback of full reference after answers are revealed. Answer concealment preserved in recall. Existing record/replay retained.
- Sequential batches advance on the speech utterance's end event. Stop, new playback, hide forms or leaving the lab invalidate prior batches.

## Automated validation
- node test-foundations.mjs: passed 35 targeted assertions, 14,688 generated conjugation variants, 1,897 distinct French tokens, 124 foundation prompts, drill, weak area and persistence tests. Additional tests passed for all 54 cell audio controls, 16 batch controls (all, six columns and nine rows), simulated sequential playback/cancellation, slow rate, every reference variant and example, multiple-choice and transformation audio, and hidden-answer protection.
- node test-dictionary.mjs: passed 24 dictionary checks, gesture mocks, 4,802 lesson-token instances and 32,256 original sentence-generator combinations.
- Node syntax checks passed for source modules and standalone script. Embedded JSON equals modular JSON. V15 lesson, vocabulary, dictionary, A1+, workbook and legacy module data checked byte-for-byte. Service worker precache references and ZIP integrity verified.
- Browser binary absent; actual audio output, installed French voices, microphone recording and pixel-level responsive layout were not verified in a live browser. The tests above validate generated markup and mocked speech dispatch, not actual audio quality. French voice preference remains fr-CA (fallback to another French voice if available). Claude host runtime was not tested. No new external API or paid service required.
