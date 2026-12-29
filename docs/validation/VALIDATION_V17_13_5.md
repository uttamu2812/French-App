# V17.13.5 — Grammar Quick Guide

## Changes
- Learn → Quick Guide: 8 independent topics, 27 compact reference tables, no additional top-level menu or study-level selector.
- Regular -er, second-group -ir and attendre-type -re present patterns; six tense comparison using the existing Foundations conjugation engine, plus 3 complete grids with 9 pronouns × 6 tenses each; present, imperfect, future and conditional endings; high-frequency irregulars and exceptions; past-participle agreement guidance.
- Articles and contractions, subject/object/reflexive/stressed pronouns, possessives and demonstratives, prepositions, question words and three styles, adjective and colour agreement, sentence structure and negation, adverbs and connectors.
- 515 individual French audio controls use the existing global French voice/speed adapter; no audio provider added. 1,270 French token occurrences in structured reference cells resolve offline, including the new form noirs. The audit does not claim exhaustive coverage of all explanatory prose or spoken French.
- Read-only reference; no progress/storage schema, lesson, question bank, AI or practice content changes. Existing identifiers and app data remain intact except the additive dictionary entry. Modular and standalone builds and offline cache updated.

## Validation
- Targeted Quick Guide tests cover topic count, table shape, example conjugation, selected topic state, audio attributes, no nested level selection, dictionary resolution.
- Standalone shell regression checks all 17 routes/aliases across 4 levels, all 78 lessons × 5 stages, topic switching, and French audio dispatch with a mocked fr-CA voice.
- Initial PR browser validation exposed a CSS conflict: the topic navigation used a nav element inheriting the legacy fixed-position menu. The controls now use an in-flow navigation region. Responsive test scenarios cover the position, all 3 pronoun grids, and all 8 topics at 320, 390, 430, 768, 1024 and 1440 px. The local browser could not launch because the Chromium binary is unavailable; repository CI must run the actual browser tests before merge.
- Real device audio, microphones and live Claude are not verified by mocks.
