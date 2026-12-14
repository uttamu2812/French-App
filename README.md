# Parlons V14.1 - Sentence Mastery Lab

Open Claude.ai and upload `Parlons_Claude_Artifact.html`. Ask Claude to create an AI-enabled interactive Artifact from the complete file, preserving the embedded data and existing `claude.use("sample")` bridge. Grant AI access if offered. This HTML is a candidate, not a published Claude Artifact. Claude may require adapting the bridge or may reject the file size or iframe; no live Claude runtime test was possible. Do not paste API keys.

The AI Tutor combines teaching and voice conversation. Select a level A0–B2, choose a scenario, type or use microphone, review the transcript, then send. Browser audio depends on available voices and permissions. Claude usage limits apply. Local lessons remain available without AI. The B2 tutor level does not imply a complete B2 curriculum. Existing workbook coverage is partial (see COVERAGE.md).

The modular source remains available for ordinary web hosting, but Claude AI requires a compatible Artifact runtime. The standalone HTML embeds the same data and workbook. Service worker is disabled in the standalone file. Progress is browser-local; export from the old version and import in the new one where supported. Artifact storage and microphone permissions are unverified.

## Pronunciation lab
Separate letter/ accent names, isolated synthetic eSpeak French sounds, example words and slow playback. Browser speech prefers fr-CA; isolated clips are not native Quebec recordings. Contrast examples and common exceptions are included. No phoneme scoring.

## V13.8 Numbers
Expanded A0 and A1 number lessons with 0–100, large numbers, contextual examples and audio. Existing card IDs retained where possible. Browser speech is not native-speaker recorded audio. Existing listening, quiz and transcript-based speaking modes use the expanded cards. No live Claude runtime test.

## V14 learning studio
78 lessons (67 retained, 11 added). Each has a new concise rule, contrast, two translated audio examples, sentence-building and grammar/meaning practice. Open Learn > lesson > Sentence map. Past: what I did contains the interactive etre scaffold; other lessons have clickable model sentence scaffolds. Teach me with Claude sends current lesson and up to five unresolved weak-area targets to the existing Claude host integration. No API token required. Existing browser storage keys remain unchanged. New content is introductory, not a full B2 or TEF/TCF curriculum. Legacy reference notes are retained and may contain inaccurate pronunciation or imported text artifacts. Live browser/Claude audio and AI integration not verified. Static syntax and data coverage checks only.

## V14.1 Sentence Mastery Lab
Open Sentences. Eleven modes include rules, word ordering, constrained generator, sentence scaffold, transformations, expansion, writing, dictation, speaking, story and original practice. Select level and lesson for model-based exercises. Generator uses six verbs, eight subjects, six tenses, three forms, two objects per verb and four time choices. It is not a general-purpose conjugator. Claude correction accepts alternative translations when the host bridge works; unmatched independent answers are not automatically marked wrong. Mastery is local (three correct retries); the existing Weak Areas and daily activity counters are updated on graded attempts. Story review is AI feedback, not a formal mastery score. Browser audio and microphone availability vary. The new mastery key is separate from existing progress exports. No live browser or Claude account testing was performed. Node mock tests covered 864 generator combinations, 11 view render functions and grading, not linguistic validation of every combination. Existing 78 lessons and data files are unchanged.

## V14.2 — Vocabulary and Question Mastery
Vocabulary opens the new lab; Original retains the earlier vocabulary modes. Questions opens the new question lab; Saison workbook retains the embedded workbook. New local data uses parlons-v142 and is not included in the old progress export. Ten curated verbs, fifteen starter enrichment entries, ten regional entries, two topic maps and eight new question-formation drills are included; the lesson bank reuses existing drills. Visual cues are emoji, not photographs. IPA is inherited and not a verified Quebec transcription. Claude, microphone and actual browser layout require live testing. Existing dashboard, lesson views and Sentence Lab remain in place; word-specific sentence coaching uses Claude rather than a direct Sentence Lab handoff. No full dictionary linguistic audit has been performed.

## V14.3 structural redesign
New Today dashboard, grouped sidebar, collapsible contextual coach, five mobile categories, dedicated pronunciation/workbook/wordbook routes and shared lesson stages. Original practice engines and data retained. Resume stores last lesson index, not exact exercise position. Daily plan is suggested minutes; activity counts are actual recorded actions. Browser smoke test used Chromium with embedded HTML via set_content because direct navigation is blocked in the environment. Dashboard checked at 1440, 900 and 390 pixels; desktop navigation and resume checked. Live Claude, microphone, persistence across reloads and exhaustive lesson interactions not tested. Vocabulary/sentence/question internals retain V14.2 engines with shared layout styling.

## V14.4
Navigation consolidation; see VALIDATION.md for scope and limitations.

## V14.6
Sentences → Quick Review: compact table, 15/20 daily goal, batch selection. Questions → Sentence recall: speak, listen or recall today, previous days, favorites or all sentences.

## V14.7 Quick Review audio
Choose today's batch, then Play all today. Set normal/slow speed, 1–5 repetitions and 0–10 second gaps before starting. Pause cancels the current utterance; Resume restarts that repetition. Stop or another navigation/button action ends batch playback. Individual audio remains available. Browser French voices are required.

## V14.8
Questions > Sentence recall > Speak: record, stop, replay original audio, optionally save or download, check answer, then compare reference and original. Optional speech-to-text is separate. See VALIDATION_V14_8.md.
