# Parlons — French from A0 to B1

**Current learning release: V17.14.4 — Introduction Pronunciation and Natural Audio (Claude-only)**

A personal interactive French-learning application with Canadian French audio and English guidance, designed for everyday and workplace conversation. The local learning tools need no AI account or build service. Dynamic Camille coaching requires a compatible Claude AI-enabled Artifact and its available usage allowance.

## What's new in V17.14.4

- **English-style pronunciation** for all nine full B1 introduction paragraphs, six fill-in templates and their six completed model sections. Independent show/hide control, approximate sound legend, and no misleading static hints for private model text.
- **Introduction playback:** natural (up to 0.9×, 280/500 ms sentence/paragraph gaps) or slower practice (up to 0.72×, 430/720 ms gaps), retaining commas within sentences and respecting the app voice-speed setting. Prefer an advertised natural/enhanced Canadian French device voice, falling back to another French voice when necessary. Paragraph replay, current paragraph highlight, playback status and cancellation-safe queue. Existing follow-up questions and interview playback remain unchanged. See [validation](docs/validation/VALIDATION_V17_14_4.md).

## What's new in V17.14.3

- **Build your introduction:** six bilingual fill-in templates, cues and examples aligned to the approved Arjun script in speaking order: identity, family and home, languages, personality and hobbies, education and career, French goals and closing. Combined model playback matches the full B1 script, and draft preview follows the same sequence. Previously imported profiles retain their original section order.
- No changes to the 42 follow-up questions, question themes, mocks or progress. See [validation](docs/validation/VALIDATION_V17_14_3.md).

## What's new in V17.14.2

- **Arjun's introduction** now uses the approved profile at A0–B1: Kolkata, Toronto, family, languages, hobbies, computer science degree, IT-management role, work experience and French goals. The full B1 script uses the approved wording (age written in words for speech). All 42 replies were reviewed; suggested details are labelled for personalization.
- **Most frequent** opens as the initial follow-up category with 12 curated core prompts, using the same stable question IDs and self-ratings as the full bank. This is a study priority list, not verified exam-frequency data.
- Updated comprehension questions, dictionary coverage and responsive checks; prior comprehension answers remain in backups, with separate evidence for the revised A1/A2/B1 quizzes. See [validation](docs/validation/VALIDATION_V17_14_2.md).

## What's new in V17.14.1

- Updated the fictional Arjun sample in Reading & Listening (A0–B1), the full bilingual B1 introduction, its six rehearsal sections and relevant follow-up answers. Age and experience are calculated as of January 2027.
- Follow-up topics now have separate expandable question cards with normal/slow audio, hidden model answers, recording, self-ratings, review filtering and existing progress. All 42 stable prompt IDs and the local personal-profile option are preserved. See [validation](docs/validation/VALIDATION_V17_14_1.md).

## What's new in V17.14.0

- **Exam Prep is now a top-level workspace**, outside Practice, accessible directly from the desktop sidebar and mobile bottom navigation. General study continues to use the existing A0–B1 routes; TCF speaking stays fixed at B1.
- **Redesigned UI:** teal and neutral light/dark colors, icon-led desktop navigation, more focused page headers, and a dedicated exam workbench with introduction, follow-up questions, timed interview, and actual self-rating progress. On smaller displays, its sidebar becomes a compact mode-and-progress panel above the content.
- Existing 78 lessons, 42 exam prompts, all audio/recording controls, private profile, workbook, progress IDs and backup schema are preserved. No new exam skills, external services, or official scoring. See [validation](docs/validation/VALIDATION_V17_14_0.md).

## What's new in V17.13.8

- **Learn → Quick Guide → À, de, en & contractions:** eight reference tables explain choosing by meaning, the four article patterns, the two meanings of du/des/de la/de l’, de/d’ with quantities and negation, geographic destinations and origins (including Canada), en/dans/à/chez/sur, verb-required prepositions, and en/y pronouns. Bilingual examples, French audio, direct lesson/practice links and a mobile-scrollable comparison chart. See [validation](docs/validation/VALIDATION_V17_13_8.md).

## What's new in V17.13.7

- **Vocabulary → Important Vocabulary:** 224 curated everyday entries, including 85 verbs, 50 nouns, 22 adjective forms and core expressions/function words. Includes both supplied vocabulary lists, French sound hints, English meanings, noun articles, normal/slow audio, favorites and category-filtered practice (up to 20 words per batch). Shared across levels; existing vocabulary IDs and progress remain intact. Nine missing canonical entries and 39 offline dictionary keys added. See [validation](docs/validation/VALIDATION_V17_13_7.md).

## What's new in V17.13.6

- **Learn → Quick Guide:** 38 direct links grouped into related lessons and practice at the top of each topic. Lesson links open the matching stable lesson ID; practice opens the exact Foundations topic in active recall, Question Formation practice or Sentence Mastery word order. The selected study level remains unchanged; Foundations practice uses the current and earlier levels. No learning data or progress schema changes. See [validation](docs/validation/VALIDATION_V17_13_6.md).

## What's new in V17.13.5

- **Learn → Quick Guide:** a shared A0–B1 reference with 8 topic selectors and 27 compact tables. Compare regular -er/-ir/-re patterns, six tenses for all nine subject pronouns in collapsible comparison grids, irregular verbs, articles, pronouns, prepositions, question words, adjectives/colours, sentence structures, adverbs and connectors. Individual French examples use existing Canadian French audio and dictionary lookup. No new progress or level filtering. See [validation](docs/validation/VALIDATION_V17_13_5.md).

## What's new in V17.13.4

- **Questions:** one compact, contextual control panel above the learning content. Select workspace, topic, search, review filter, question display, English-first audio, English text visibility, page and playback actions from the top. Advanced playback options (including voice previews, repetitions, speed, pause, auto-next and background listening) are collapsible. The Formation Lab builder/comparison filters and practice mode/queue selectors also appear in the same panel. Individual play, recording, reveal and checking actions remain beside each exercise.
- Mobile-friendly wrapping, keyboard focus retention for top controls, and a link back to the toolbar below long question lists. No learning content, progress, saved audio preferences or checkpoints changed. See [validation](docs/validation/VALIDATION_V17_13_4.md).

## What's new in V17.13.3

- **Practice → Questions → Play English first:** optional English → French playback of each question and reply in the reference bank, continuous Q&A, shadowing, available practice examples and Formation Lab. French-only is the default; the choice is saved on the device separately from Show/Hide English.
- Each logical line completes only after French audio; pause/resume replays the interrupted logical line in the currently selected language mode. The existing French question/answer voices, French slow audio, repetition and automatic page advance are unchanged. Missing English translations and unavailable English voices fall back to French; listening comprehension and dictation tests stay French-only. See [validation](docs/validation/VALIDATION_V17_13_3.md).

## What's new in V17.13.2

- **Exam Prep → Personal practice profile:** import a private JSON profile containing six bilingual introduction sections, the full bilingual introduction and model replies to all 42 existing questions. Includes normal/slow audio, reveal-only answers, and the same personalized models in timed interview review. Switch back to the standard sample or remove the profile.
- Imported content is stored in this browser only and excluded from progress backups. The public biography and existing question IDs remain unchanged. Keep the original profile file privately to reuse on another device. Claude receives only the reply explicitly submitted for feedback. See [validation](docs/validation/VALIDATION_V17_13_2.md).

## What's new in V17.13.1

- TCF Speaking is fixed to B1, independent of the main A0–B1 study selector. The six-part short introduction and all 42 model replies follow Arjun’s existing B1 Reading & Listening biography. The full original model is read from the shared reading data, not copied. Some replies are illustrative; personalize them.
- B1 exam progress and Claude feedback are independent of the current study level; any earlier non-B1 exam records remain in backups unchanged. See [validation](docs/validation/VALIDATION_V17_13_1.md).

## What's new in V17.13.0

- **Practice → Exam Prep → Speaking:** TCF Canada Task 1 guided interview preparation. Six bilingual introduction sections (identity, work/study, learning French, family, leisure, future plans) with editable personal drafts, original models and normal/slow audio; 42 follow-up questions (seven per theme) with revealable model replies, self-rating and review filters.
- **Timed practice:** two-minute no-preparation simulation, rotating six-theme prompts, French-only interview questions, manual next/end, and review after completion. This is an independent practice tool, not an official question list, full speaking exam or NCLC score prediction. The other two speaking tasks and listening, reading and writing preparation are not yet implemented.
- **Voice and privacy:** reuse native fr-CA recording/transcription, replay, record-only or host dictation fallback where available, and optional Claude-only transcript feedback outside the timed interview. Personal drafts, recordings and mock replies remain in session memory; only per-level self-ratings and rehearsal/mock counts are stored and included in the existing optional backup.
- 17 curated dictionary forms and eight canonical vocabulary entries added without changing previous IDs or content. See [validation](docs/validation/VALIDATION_V17_13_0.md).

## What's new in V17.12.5

- **Question Formation → Patterns & rules:** Core verb and question-word patterns now appear before the everyday location, time, duration and other examples. The existing level filters, inversion-first style order, English meanings, audio, questions and progress are unchanged. See [validation](docs/validation/VALIDATION_V17_12_5.md).

## What's new in V17.12.4

- **Question Formation:** Inversion / direct question first, then est-ce que and everyday speech in the guide, builder and comparison. 26 additional everyday patterns with English, audio and grammar guidance (56 total), including where/what is, time, duration, distance and frequency. The existing 142 generated comparisons and historical drill queues remain intact.
- **Continuous Q&A:** All 500 bank intents are covered by 507 pairs: original 396 caption exchanges (389 unique intents) plus 111 previously uncovered bank questions using study-level model replies. Seven existing alternate caption exchanges remain. The original pair IDs and listening checkpoints are preserved, and a previously completed queue can resume at the new material.
- **Conversation, Ask, Reply:** one Speak/Stop action records the original voice and recognizes French together when supported. The clip is playable, the transcript editable, and submission remains explicit. If combined capture is unavailable, record-only or Claude host dictation-only fallback is offered where supported. No new AI provider, paid service or recording upload by Parlons. See [validation](docs/validation/VALIDATION_V17_12_4.md).

## What's new in V17.12.3

- Continuous Q&A and Question Bank retain the previous question voice preference and automatically choose one male French answer voice, prioritizing natural/enhanced voice names, a distinct voice, Canadian French and a matching provider when comparable. No synthetic pitch manipulation, new API or paid service.
- Playback settings display the two active voices with preview icons instead of voice dropdowns or Swap. When a natural male voice cannot be identified, the best available fallback is identified in the interface. Browser/OS voice availability and sound quality vary. See [validation](docs/validation/VALIDATION_V17_12_3.md).

## What's new in V17.12.2

- **Question Bank → Play all from here** automatically advances through remaining pages of the current topic, search and review filter, playing the chosen styles, replies and repetitions with the existing voice and speed settings. Turn off **Continue to next page** to play one page only.
- **Pause / Resume / Stop** saves the exact next uncompleted line and repetition, per study level. Resume restores the saved selection, page and playback settings after navigation or reload. New playback replaces that level's previous saved session. Individual line/scene previews and the Daily workout remain separate. A changed review selection that removes a remaining item requires a new session. No automatic playback after reload or change of level.
- Existing continuous Q&A, progress, Canadian French voices and background listening remain unchanged. See [validation](docs/validation/VALIDATION_V17_12_2.md).

## What's new in V17.12.1

- **Question and answer styling:** blue question panels, green answer panels, visible role labels and role-specific playing highlights in continuous listening and question-bank dialogues. Compact side-by-side player on desktop, stacked question/reply on smaller screens.

- **Questions → Continuous Q&A / Question Bank → Playback settings:** independent question and answer device voices, automatic distinct voices with Canadian French preference, preview and swap (superseded by the fixed voice policy in V17.12.3). If a saved voice disappears or only one French voice exists, use the available French fallback. Native voice gender is not standardized.
- Background listening is enabled by default for Q&A and reference audio while switching browser tabs; it never keeps microphone practice active when hidden. Optional **Keep screen awake during playback** requests a visible-tab wake lock, releasing it when stopped. Browser/OS suspension or a manual lock can still interrupt speech.
- Save continuous listening position, repetition, next line and settings locally, so **Resume** works after reload or interruption. No new provider, no recording uploads, no migration of learning progress. See [validation](docs/validation/VALIDATION_V17_12.md).

## What's new in V17.11.0

- In **Questions → Continuous Q&A**, play all 396 distinct bilingual model exchanges or choose a topic. Repeat each question and answer 1, 2 (default) or 3 times, select a question style, slow audio, pause between lines, hide English, go to a pair, pause/resume or stop. The player uses browser French speech synthesis, not the original recording; leaving the page pauses it.
- All 398 supplied English-caption exchanges are represented; two equivalent repeats are consolidated. Translation examples use vous where appropriate. The question bank now contains 500 canonical intents and 1,500 style forms (331 new intents); Camille's Topic Questions accesses this same bank. Original IDs/models remain intact.
- Added 92 vocabulary entries, 1,616 dictionary keys, 45 Basics prompts with model answers and three-style tooltips, and practical Quick Review replies. See [validation](docs/validation/VALIDATION_V17_11.md).

## What's new in V17.10.2

- In Camille's **Voice, translation & recording options** / **Conversation options**, select French (Canada), the default, or French (France) for browser recognition. Choose **Browser French only** to prevent Claude host dictation fallback; automatic mode still supports the host when browser recognition is blocked.
- Unexpected non-Latin transcripts (including Bengali and Devanagari) pause conversation without sending an answer to Claude or affecting question progress. Retry, change recognizer, or type in French. An original clip remains available when browser recording succeeded; host dictation is transcript-only.
- Shared voice exercises reject unexpected scripts before submitting them to practice callbacks. Recognition language tags are requests, not guarantees; Latin-script misrecognition is still possible, and the app does not translate or invent speech. See [validation](docs/validation/VALIDATION_V17_10_2.md).

## What's new in V17.10.1

- Topic Questions advances after Claude accepts a reply in either question direction, including typed and manually submitted microphone replies. Hands-free still resumes listening after the next French prompt when supported.
- Audio-off and failed feedback playback no longer block the next question. Corrections, coaching and uncertain answers pause for review. Disable **Next question after a correct reply** in conversation options to review before continuing. Pronunciation practice still pauses for recording comparison.
- See [validation](docs/validation/VALIDATION_V17_10_1.md). No changes to question IDs, lesson data or progress keys.

## What's new in V17.10

- **Camille AI** is a single coaching workspace: Learn, Conversation, Topic Questions and Pronunciation. Use the existing Claude coach, guided conversation, hands-free voice and personal Weak Areas revision without a second main menu.
- **Topic Questions** uses all 169 existing question intents across 16 topics, in three styles (507 forms). Filter by topic and style, then answer Camille in French or ask the question yourself. Ask mode hides the French wording until reveal or an attempt. Camille provides level-aware feedback and accepts natural alternatives.
- Normal/slow French audio, optional English, microphone or typed replies, retry/skip, saved position per level/topic/style/direction and separate practice progress. Hands-free advances after an accepted answer; corrections pause for review.
- Pronunciation offers a focused repeat-and-compare activity using the same question bank and original voice playback. Transcript feedback is not acoustic scoring. The existing optional acoustic assessment remains off by default.
- Camille question progress is local and included in the existing progress-file export/import. Audio and conversation text are not added to that progress file. All earlier content and saved history are retained, including the V17.9 workbook fixes. See [validation](docs/validation/VALIDATION_V17_10.md).

## What's new in V17.9

- Saison activities and Extra practice have consistent in-page **Check answer**, **Solution**, and **Retry** controls. No confirmation dialogs or early answer playback.
- 966 supplemental answer gaps filled (944 expected/model answers and 22 open-ended speaking samples); all 1,535 original exercise rows remain accessible. Model translations allow self-review rather than rejecting every alternative wording.
- Normal/slow Canadian French audio, listening passages, corrected missing choices and exercise context, clearer pagination, duplicate sections hidden by default (still accessible).
- Both original and supplemental workbook progress use their existing local storage keys. Reveals are saved separately from checked and self-rated progress, with a combined workbook-specific JSON export/import.
- See [validation report](docs/validation/VALIDATION_V17_9.md). The Saison content is a partial transcription with supplemental practice, not the complete official book or official answer key.

## What's new in V17.8

- Vocabulary is a shared A0–B1 reference, independent of the study-path selector. The library offers an optional level filter, curated everyday essentials, legacy list/cards/quiz, cognates, same/similar sounds and similar expressions.
- Daily Practice plans adjustable new/review batches from all words, current filters, essentials, favorites, due or weak words. Learn first, then recall; listening, speaking, pronunciation, spelling, recognition, noun gender and self-rated context practice are available.
- Word Connections replaces the two fixed maps with curated relationships and all existing vocabulary topics. Each visible set can be played normally/slowly and turned into a practice batch.
- Smart Revision separates checked answer results from self-ratings; unseen words are not treated as due. Short local microphone recordings are ephemeral. Progress, wordbook and session data remain under the original vocabulary storage key and are included in new progress-file backups.
- Conjugation stays in Foundations Mastery, accessed via a shortcut rather than a duplicate tab. Existing free practice and Claude sentence coaching remain available.

## What's new in V17.7

An audit against the ten units of the user-provided *Rendez-Vous* A1 book identified gaps and enrichment opportunities. New explanations, examples and exercises have been written independently and placed in the existing Parlons learning modules.

- **Lessons:** nine expanded guides and four enhanced existing guides, with explicit rules, exceptions, bilingual examples and assessment. All 78 lesson records remain.
- **Basics:** 70 additional audio-first items, including an **Ordinal numbers** topic under Numbers, dates & time (1st–20th). All 1,422 shared items remain available without a level filter.
- **Vocabulary, Foundations and pronunciation:** 65 additional vocabulary entries, 365 exact dictionary additions (116 word/entry mappings and 249 contextual lookups), 23 new foundation reference/practice entries, and individually playable sound-contrast examples at normal or slow speed.
- **Practice:** 8 original bilingual readings with 24 questions, 9 everyday question intents with three styles and level-specific replies, 5 question-builder actions, 17 Quick Review sentences and 25 supplemental workbook exercises.
- **AI Coaching:** housing, preparing a meal and planning a museum outing as new level-aware scenarios using the existing Claude-only integration.

No new main navigation, no changes to the saved-progress schema, no publisher PDF or audio bundled. See the [curriculum coverage audit](docs/coverage/CURRICULUM_V17_7.md) and [validation report](docs/validation/VALIDATION_V17_7.md).

## Start learning

- **Static website:** serve the repository root over HTTPS. Open `index.html`. GitHub Pages or Cloudflare Pages can publish the root without a build command.
- **Claude:** upload [Parlons_Claude_Artifact.html](Parlons_Claude_Artifact.html) to Claude and request an AI-enabled Artifact. The file includes embedded lessons, dictionary, CSS and workbook; host microphone and AI capabilities depend on Claude.
- **Local development:** run `python3 -m http.server 8000` from the root, then open http://localhost:8000/. Direct file opening is not a reliable way to test the modular app.
- **Progress:** local to the current browser/origin. Use existing backup/export features before switching devices or deployments.

### Similar expressions in Basics (V17.6.9)

Open **Learn → Basics → Similar expressions** (or **Common phrases → Focus → Similar expressions**). Select from all 34 expression groups, independent of the global study level. Compare the complete group with English meanings, situation-specific usage, normal/slow audio, and group playback. Use the existing listen-and-repeat, listening check, speaking recall, microphone recording/playback, self-rating and due-review tools. French model answers and the group reference stay hidden until recall is revealed or listening is answered. Similar meanings can have multiple valid spoken alternatives. The 59 already-present phrases use their existing Basics IDs; 61 new entries bring Basics to 1,352 shared entries. The group and current entry are saved alongside existing Basics progress. Vocabulary and Basics have separate established progress stores; no cross-module score migration is performed.

### Similar expressions (V17.6.8)

Open **Learn → Vocabulary → Similar expressions** to compare 120 common French expressions grouped by 34 communicative purposes. For example, compare *à bientôt*, *à tout à l’heure*, *à plus tard*, *à la prochaine*, *à tout de suite* and *à demain*. Each entry has an English meaning, a precise usage or register note, normal/slow French audio, and the usual favorite control. The group note clarifies when expressions are not interchangeable. Search French, English or the situation; the full matching group stays together. Cumulative level recommendations: A0 22 groups, A1 30, A2 33, B1 34. Practice recalls any listed alternative appropriate to the broad purpose, or transcribes the exact expression heard. Unlisted alternatives are not automatically declared wrong or added to Weak Areas. Existing Homophones, Similar sounds and other vocabulary filters remain separate.

### Full learning roadmap (V17.6.7)

**Learn → Lessons** contains all 78 lessons at once, organised into four expandable curriculum sections. The study-level selector is removed from the lesson catalogue and individual lesson pages. Open any lesson, browse the full roadmap, or resume the last lesson from this catalogue without changing the selected level used in Vocabulary, Practice, AI coaching, Today and My Progress. Today still resumes the selected-level lesson. Lesson activities and checks remain attributed to the actual lesson's original level. Contextual lesson coaching explicitly uses that lesson's level. Basics remains shared and independent.

### Similar-sounding French words (V17.6.6)

Open **Learn → Vocabulary → Similar sounds** for 40 carefully grouped contrasts (90 forms), including mari / marié / mariage, tu / tout, poisson / poison and travail / travailler. This separate filter compares near-sounding words and grammatical forms, rather than requiring identical pronunciation. Each member provides an English meaning, broad IPA, approximate English-style pronunciation, bilingual example and normal/slow French audio. The group note identifies the sound difference. Search either language to retain whole groups, and select **Practice group** for example-based listening, spelling, recognition and contextual practice. The global learning level reveals groups cumulatively (17 at A0, all 40 at B1). These are curated learning contrasts, not an exhaustive list or acoustic pronunciation assessment; regional accents may change or merge some contrasts.

### French homophones (V17.6.5)

Open **Learn → Vocabulary → Homophones**. 39 curated sound groups (95 distinct forms) contrast similar-sounding French words and grammar: ou/où, a/à/as, marché/marcher, son/sont, on/ont, mer/mère/maire and more. The global level makes earlier groups available cumulatively; A0 has 12 groups. Search one spelling or English meaning to retain the complete matching group. Each group includes shared approximate IPA/English sound guidance, normal/slow word and example audio, bilingual sentences, a usage rule and favorites. Three close contrasts are explicitly marked because pronunciation may differ across Québec/other French accents. Practice group uses a sentence-level listening cloze, not isolated homophone dictation; spelling must distinguish accents and forms. Ordinary vocabulary speaking remains available outside this filter. 62 existing IDs are reused and 33 absent forms added; local progress and all other filters remain. The list is curated, not an exhaustive phonetic dictionary.

### Everyday replies in Basics (V17.6.4)

Open **Learn → Basics → Common phrases → Focus → Everyday replies** for all 77 vocabulary replies in the shared audio-first practice. 45 missing phrases were added; 32 were linked to existing Basics IDs, including entries in other topics. Listen, slow down, record and compare, recall with hidden French, or play the daily batch. English-friendly sound hints, usage notes and search aliases come from Vocabulary. No duplicate practice IDs or additional study level. The selected reply focus resumes with its last saved item.

### Everyday replies (V17.6.3)

In **Learn → Vocabulary → Everyday replies**, find 77 short everyday responses (35 at A0, 42 at A1): greetings, acknowledgment, clarification, agreement, polite refusals and workplace responses. Includes 49 new entries and 28 existing ones without duplicate IDs. English search aliases, approximate pronunciation hints, normal/slow French audio, contextual usage and the existing Practice/Wordbook/revision functions are available. The global Study level remains the only level selector. Notice the distinction between “Je n’ai pas de questions” (I have no questions) and “Pas question !” (No way!).

### Colour agreement (V17.6.2)

Open **Learn → Lessons → A0 → Colors → Learn**. Compare 15 everyday colour entries in masculine and feminine singular, with 30 bilingual noun phrases and normal/slow audio for each form and phrase. Rule checks include feminine and plural agreement; common invariable and compound colours are explained. Existing flashcards, content IDs and progress are preserved. See [validation](docs/validation/VALIDATION_V17_6_2.md).

### Article comparison examples (V17.6.1)

Open **Learn → Lessons → A1 → Articles → Learn**. The existing comparison table includes 30 French examples and English meanings, with normal and slow audio in the corresponding masculine, feminine, vowel/silent-h and plural cells. Compare definite, indefinite, partitive, à/de + definite, ordinary negation and measured quantities. The table stacks into two-column groups on phones; the original contextual l’, de l’ and d’ table and lesson exercises remain unchanged. All model words resolve in the offline dictionary.

### Conversation Question Bank (V17.6)

Open **Practice → Questions → Question bank → Questions & answers**. All 160 existing intents appear in 40 short situations across the original 16 topics. Each exchange shows everyday speech, est-ce que and inversion (or natural direct wording), plus shared short, full and expanded replies and a negative alternative where available. Read the next related question directly below, rather than a repeated follow-up column. The global level highlights the appropriate reply and also shows B1 polite wording when selected. Each question and reply has normal/slow audio. Play a single exchange, one situation, or a page; choose continuous conversation for question → pause → level-matched reply → next exchange, or all three styles with a reply after each. English visibility, search, repeat, pause, weak-area marking and individual speaking/asking practice remain. Nine expanded reply tails have reference-only statement alternatives for smoother turn-taking; original practice answers remain accepted. These are curated example situations, not dynamic AI conversations or personal facts. Canadian French playback depends on the available browser voice.

### Guided-first, responsive learning (V17.4)

- **Today:** one clear 30-minute guided-session entry or resume, followed by the current lesson, review counts and optional independent learning.
- **Learn:** shared Basics begins with one focused audio item and a configurable playback batch; the complete category and full playback remain available. Lessons retain all five stages. Vocabulary uses a compact bilingual layout with details on demand.
- **Practice:** Foundations starts with active recall; compare six tenses or browse any foundation reference at any time. Sentences offers Quick Review and Recall first; advanced tools stay under More sentence learning tools. Questions begins with the daily workout; question bank, conversation and formation remain accessible. Reading, Pronunciation and the embedded workbook retain their exercises and media controls.
- **Camille and Progress:** the AI-only conversation engine remains unchanged, with options on demand. My Progress unifies the original overview, revision, weak areas and readiness views; module-specific backups remain available in the overview.
- **Mobile:** five bottom destinations, category-specific menus, touch-sized controls, wrap-safe bilingual content, horizontally scrollable tense comparisons, stacked question styles, sticky reading controls and support for safe areas. All learning content, stable IDs, schemas and audio/AI engines are retained.

See [V17.4 validation](docs/validation/VALIDATION_V17_4.md) for automated checks and remaining manual verification. Responsive Chromium smoke tests and screenshots run in the PR's GitHub Actions workflow.

### English–French cognates — Vocabulary Mastery (V17.4)

Open **Learn → Vocabulary**, then choose **All words**, **True friends**, or **False friends**. True friends share a recognisable form and meaning; false/partial friends need caution because their English lookalike has a different or narrower meaning. The 392 curated records (322 true, 70 false/partial) include English-friendly pronunciation hints, connected normal/slow French audio, and 115 bilingual examples. All 70 false/partial friends include a contrast and a contextual example. Search French, the correct English meaning, or a misleading English lookalike. Use the same filters in Practice, and keep existing favorites, Wordbook, collections and Weak Areas. Cognate filters use recommended A0–B1 learning difficulty; original vocabulary records and level/ID remain intact. At A0 there are 96 true and 19 false/partial friends. The hints are approximate: read ü as French u, eu as a rounded vowel, zh like the sound in vision; nasal vowels do not have a separate pronounced n. Always listen to the fr-CA model. Other vocabulary still uses its existing pronunciation/IPA where available.

### Unified learning workspace (V17.3)

The desktop has five learning categories with collapsible groups; mobile has five destinations (Today, Learn, Practice, Camille and Progress) with category-specific menus. One Camille entry opens Tutor and Speaking partner modes. Review & Weak Areas and Readiness live under Progress. The global study level remains unique (Basics is shared). Audio speed, text size, theme and the progress/backup shortcut are grouped in the header Settings panel. The dictionary button remains available. Camille opens as a dismissible overlay on every module, preserving the full-width content canvas.

Today puts the existing saved 30-minute guided session first, with the actual resume lesson, due/weak counts, wordbook and independent practice shortcuts. The original independent plan and learning studio remain available below. Vocabulary displays compact bilingual entries with individual regular/slow audio, favorites and expandable pronunciation/examples/details. Sentence Mastery starts at Quick Review; the question workspace presents four top-level choices with daily listening, asking, answering and review submodes. The 160 question intents and all three-style playback and practice remain unchanged. All checked progress, readiness, personal wordbook, recordings and backup schemas retain their established behavior; module-specific backups are still separate.

### Learning Academy — Lessons (V17.2)
Open **Learn → Lessons**. The lesson catalogue uses responsive multi-column topic groups. While studying, use Browse lesson roadmap to open the course in place; no second sidebar permanently takes space. The Camille AI header button opens a floating lesson coach on demand, closed by default throughout the app. All 78 original lesson IDs are preserved and grouped by level and learning topic; the global selector is still the only study-level control. The full-width workspace keeps the five stages: Learn (rules, exceptions, wide comparison tables), Examples (dense bilingual rows with normal/slow audio, existing flashcards and maps), Practice (rule checks and listening/speaking/sentence construction), Assessment (local lesson scores plus original quiz and grammar drills), and Reference (number tables and archived notes). Responsive grids use multiple columns when space allows, stacking controls and translations on smaller screens. Related learning and Camille shortcuts remain available in a collapsible section. Resume restores the last lesson stage. Lesson content, assessment data and progress are unchanged.

V17.0 expands 24 lessons: all 10 A0 lessons, plus priority articles/partitives, noun gender/plural, prepositions, subject pronouns, possessives, adjectives, question words/formation/groups, negation, core verbs, -ER spelling changes and -IR/-RE/irregular comparison. The other 54 use the original guide and examples in the redesigned layout and are explicitly labeled as pending expansion. Imported notes are preserved separately as an unreviewed archive; the new guides use clean English/French examples. Further A1–B1 enrichment remains planned rather than claiming completion.

### Start today’s learning

The Today dashboard now offers a saved, level-specific five-stage guided session: retrieval, sentence patterns, listening comprehension, speaking/recording, and lesson-connected Camille conversation. The 30 minutes are suggested, not a timer or certified proficiency claim. Resume an unfinished session even on another day. Independent practice remains available from the existing menus. On every seventh finished session the plan reviews prior material. If Claude or microphone access is unavailable, skip or self-check without creating fake speaking evidence.

### Reading & Listening Lab

Open **Practice lab → Reading & Listening**. The existing study-level selector filters the 44 passage library: A0 (11), A1 (16), A2 (11), B1 (6). Use the full-text player (normal or slow), individual line audio, optional English translations, keyword/topic filters, and 93 comprehension questions. Listen-first mode conceals the passage and requires complete playback before questions unlock. Read aloud, record a short clip locally (up to 30 seconds), replay and self-check; this is not acoustic scoring. Each level has separate resume and checked comprehension progress; missed answers enter Weak Areas. Paste personal texts into the local-only editor rather than adding personal details to a published source. Use the compact passage selector and expandable library; the full-width workspace shows bilingual columns or continuous French text. The four level-specific introductions use Arjun, a fictional name, with the supplied background; advanced levels add more detail and natural connectors. All earlier passages remain. A private introduction pack can override these examples on your device. V16.1 multi-AI remains parked; Claude is the only AI provider.

### Basics — shared audio-first academy (V17.5)
Open **Learn → Basics** (also from Today). This shared starter/refresher has 1,291 entries in 14 categories, including all original 347 stable IDs. The global study level remains hidden in this one shared module. Topics include all 0–100 numbers, larger numbers, dates, prices and time; 101 core verbs with audible present-tense forms (falloir is impersonal; full tense comparison remains in Foundations), 307 nouns, adjectives and colours, articles and pronouns, prepositions and directions, adverbs and connectors, sentence patterns, 104 everyday questions, 194 phrases and 43 two-turn conversations.

Choose a topic or search in French/English; choose batches of 5, 8, 10, 15 or 20. Default is 15. Use Listen & repeat, Listening check (randomized choices), Speaking recall (English prompt, hidden French, record, reveal, compare, rate), and Role-play for conversations (hear the question, answer aloud, reveal the model reply). Normal/slow audio, full-category and example queues, original voice record/replay and slow playback remain. English-friendly sound hints are approximate; they cover the lexical entries in verbs/nouns/adjectives/colours, numbers 0–100 and selected other entries. Full phrases use French model audio; a respelling is not a phonetic guarantee. The pronunciation lab remains the detailed reference.

In **Basics → Everyday questions**, tap **ⓘ 3 question styles** on the current question or its browse card. Compare everyday speech, est-ce que and inversion with individual normal/slow audio, preserving vous for polite questions and tu for the original informal questions. The reference appears only in study mode or after revealing/submitting a recall/check answer. All 104 entries retain their original progress IDs; style playback is a reference, not new mastery evidence. Some short/idiomatic questions need natural contextual variants, explained in the panel. See [V17.5.1 validation](docs/validation/VALIDATION_V17_5_1.md).

Progress separates browsing position from unique listened entries, self-rated can-say entries, listening accuracy, recording counts and due reviews. Batch/category counts are explicitly labeled. Successful speaking recall schedules the next review in 1, 3, 7, 14 or 30 days; repeat-later remains due immediately. Confidence is not an acoustic or official level score. Existing version-2 storage and backups are compatible; new review fields are optional. Recordings remain session-only. No AI or paid service is required. See [V17.5 validation](docs/validation/VALIDATION_V17_5.md).

### Everyday Questions
Open **Practice lab → Questions**. V16.9 covers 160 everyday question intents (10 per topic, 16 topics), 480 three-style examples and 640 active level forms. Direct address prefers vous; earlier examples and all existing progress remain. The top Study level controls practice, while Compare A0–B1 wording is reference only. The Questions & answers view includes short A0, full A1, expanded A2/B1 example replies, 63 negative alternatives and related follow-ups. Each model has normal/slow audio and optional English. Playback settings support style selection, repeating one to three times, pauses of 1.5–8 seconds, follow-playing-row scrolling and question→pause→answer. Listen & understand offers meaning or exact dictation after playback. Ask and Answer aloud include microphone recording/replay and optional transcript/typing, hidden models, and Claude feedback. Conversation offers 16 offline guided sequences with optional handoff to Camille; the daily workout recommends 10 questions and five self-reported stages totaling 15 minutes. Review summarizes listening, question matches, reply matches and items requiring further practice per level. Exact matches are evidence of matching a model, not acoustic or CEFR scores; other valid phrasing may differ. Questions stays separate from sentence drills. **Sentences → Quick Review → Sentence Recall** and **Sentences → Write → Lesson drills** preserve previous functionality and storage.

### Question Formation Lab
Open **Practice lab → Questions → Formation lab**. Learn 30 reusable question patterns (including do you, have you, can you, what/where/when/why/how, subject/object who, polite and indirect questions). The builder uses 28 core verbs with curated compatible objects, actions and destinations; select a pronoun, tense and question style, then compare spoken, est-ce que and inversion, all pronouns and six tenses in one place. The Same meaning, different question styles (3) table includes 122 compatible verb/question combinations with who (qui, à qui, avec qui), what, why, where, when, how, yes/no, which and quantity questions. Filter by verb or question word, listen to each version at normal/slow speed, and page through results. The comparison uses the builder’s pronoun and tense, is available across levels, and does not change study progress. Twelve extra statement-to-question transformations and eight common-mistake explanations are available at the bottom of Formation lab. Unsupported combinations are not invented; je inversion remains omitted. Normal/slow audio and offline English meanings accompany each generated question. Practice word order, listen-first meaning checks, or speak/type with hidden models, session-only voice recording and optional Claude feedback. Use Ask Camille this question to enter the existing speaking partner in question-practice mode. The global level controls the learning patterns and exercise queue; full tense/style comparisons are reference only. Separate level-scoped history, matched transcripts, self-ratings and review items are stored locally. Other valid wording is not automatically marked incorrect. This is a controlled template builder, not unrestricted French grammar or acoustic scoring.

The top Study level control is the only A0–B1 selector for level-based modules; it is hidden in Basics. The independent scope controls (e.g. current plus earlier material) remain available for review, and shared reference, Basics and the original A1 workbook remain accessible from any study level.

### What is included

78 lessons (A0: 10, A1: 47, A2: 12, B1: 9), 4,458 canonical vocabulary entries, 10,555 offline dictionary entries, 68 Foundations verbs with six core tenses, question and sentence mastery, pronunciation, numbers, workbook, daily sentence recall, adaptive review, Weak Areas, separate level mastery and readiness checks, Claude tutor and speaking partner.

Readiness results are learning indicators, not official CEFR/TEF/TCF scores. Speech-to-text is not acoustic pronunciation assessment.

## Repository guide

| Location | Responsibility |
| --- | --- |
| [index.html](index.html), [app.js](app.js), [styles.css](styles.css) | Canonical app shell, core learning UI and shared styles |
| [modules/](modules/) | Separate learning features: vocabulary, sentences, Foundations, level progress, dictionary, reading, adaptive revision and voice |
| [data/](data/) | Canonical lesson, dictionary and workbook exercise JSON |
| [studio.js](studio.js), [saison-practice.html](saison-practice.html) | Learning studio and original interactive workbook |
| [sw.js](sw.js), [manifest.webmanifest](manifest.webmanifest), [icons/](icons/) | Offline cache and PWA |
| [Parlons_Claude_Artifact.html](Parlons_Claude_Artifact.html), [parlons.html](parlons.html) | Generated HTML; do not hand-edit |
| [backend/](backend/) | Existing Cloudflare REST AI Worker (legacy/separate integration); deployment path retained |
| [optional-pronunciation-worker/](optional-pronunciation-worker/) | Optional Azure acoustic assessment; disabled by default |
| [tests/](tests/), [scripts/](scripts/) | Regression tests, validation, audits and reproducible generation |
| [docs/](docs/) | Technical and historical documentation |

## Development and release

Use Node.js 22+ and Python 3. No npm packages are required.

```sh
npm run build
npm test
```

The build regenerates both HTML derivatives from canonical source. Validation checks source/HTML consistency, JS syntax, cache paths, lesson/dictionary inventory, level flows, dictionary and Foundations, partner and voice mocks, and the optional Worker.

- [Architecture and module map](docs/ARCHITECTURE.md)
- [Development workflow](CONTRIBUTING.md) and [agent instructions](AGENTS.md)
- [Deployment and microphone troubleshooting](docs/DEPLOYMENT.md)
- [Learning data and local progress](docs/DATA_AND_PROGRESS.md)
- [Release history](CHANGELOG.md) and [future improvement backlog](docs/ROADMAP.md)
- [V16.0 validation](docs/validation/VALIDATION_V16_0.md) and [documentation index](docs/README.md)

**Known limits:** browser/host permissions and installed French voices affect speech input/output; Claude cannot score acoustic pronunciation from transcripts. Previous tests used simulated DOM and voice APIs, not a live authenticated Claude session. Optional external pronunciation assessment requires separately configured credentials and may incur usage charges. Never commit those credentials, private learning progress or audio recordings.
