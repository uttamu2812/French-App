# Parlons changelog

Learning releases are recorded here. Each new release should describe user-facing features, fixes, data/schema implications and validation gaps. Older detailed notes are retained in the [archived README](docs/archive/README-through-v15.4.md) and [validation reports](docs/validation/).

## V17.14.4 — Introduction pronunciation and natural audio

- Add curated English sound hints to nine model paragraphs, six templates and their six model sections; independent pronunciation toggle and pronunciation legend.
- Introduce sentence-aware playback with distinct sentence/paragraph gaps and natural/slow target rates respecting global settings; preferable Canadian French enhanced voices when available, per-paragraph replay, playback status and safe cancellation on stop, mode changes, microphone or external speech.
- Retain all French and English approved text, existing IDs, profile format, 42 follow-up answers and progress. No new services or schema migrations.

## V17.14.3 — Aligned introduction builder

- Match the six standard introduction fill-in templates, cues, model examples and draft assembly to the approved B1 script's order. Normal and slow audio, recording and personal draft remain intact.
- Keep original theme IDs and order for the follow-up bank, mock interview and private profile imports. Add four exact offline dictionary entries. No backup schema changes.

## V17.14.2 — Arjun profile and Most Frequent questions

- Adopt the supplied Arjun profile, the approved full B1 script, level-appropriate A0–A2 models, six rehearsal sections and revised bilingual follow-up replies. Label illustrative details where information is unavailable.
- Add a default Most frequent category with 12 curated existing questions, separate card list and per-category self-rating progress. No duplicated question IDs or ratings; full question bank and mocks remain unchanged.
- Add six offline glosses. Keep previous reading comprehension evidence, but use versioned result keys for the revised A1/A2/B1 introduction quizzes. Practice and listening counts, private profiles and backup schema remain compatible.

## V17.14.1 — Personal Introduction and Question Cards

- Update the fictional Arjun introduction at all four levels and relevant bilingual B1 exam replies.
- Replace follow-up dropdowns with topic navigation and independent expandable question cards. Preserve 42 question IDs, six themes, normal/slow audio, recording, self-ratings, timed practice, personal profile and backups.
- Add missing language vocabulary and offline glosses. No schema migration.

## V17.14.0 — Independent Exam Prep workspace

- Move Exam Prep out of Practice into its own desktop and mobile navigation entry. Introduce original teal/neutral workspace styling, improved shell hierarchy, a responsive contextual exam mode panel and actual question self-rating progress.
- Preserve all existing lesson/exam content, level scope, audio, microphone capture, profile import, answer concealment, progress and backups. No storage migration or new exam capability.

## V17.13.8 — Choose à, de and en

- Added a dedicated Quick Guide topic with eight decision and comparison tables, bilingual examples, existing French audio and six direct lesson/practice shortcuts.
- Explains contractions and non-contractions, partitives versus contracted articles, de/d’ after quantities and negation, places, transport, language, time, material, verbs and en/y pronouns. No progress or curriculum schema changes.

## V17.13.7 — Important Vocabulary

- Add a compact bilingual reference tab with 224 curated entries, 10 word types, French English-style sound hints, normal/slow model audio, search, pagination, favorites, and filtered practice using stable vocabulary IDs. Expand Everyday Essentials and offer the curated list in Daily practice. Add nine missing vocabulary entries and 39 offline dictionary keys without changing existing records or progress schemas.

## V17.13.6 — Quick Guide contextual shortcuts

- Replace generic module links with 38 direct lesson/practice shortcuts. Open exact lesson IDs, matching Foundations active recall, Question Formation practice and Sentence Mastery word order while preserving the global study level. Group related shortcuts above each guide topic. No curriculum or exercise progress schema changes.

## V17.13.5 — Grammar Quick Guide

- Add a shared Learn → Quick Guide with 8 topics, 27 comparison tables, English explanations, practical examples, exceptions and French audio. Reuse Foundations conjugation data, shared dictionary and audio. No level or progress schema changes.
- Compare all nine subject pronouns and six tenses for parler, finir and attendre (162 additional playable forms); compact collapsible grids with sticky pronoun column. Correct topic controls inheriting fixed-position navigation CSS.
- Add the missing offline form noirs (masculine plural of noir).

## V17.13.4 — Unified Question controls

- Consolidate Questions workspace navigation, filters, view and playback options into one contextual top panel; collapse detailed settings and keep individual exercise controls near the content. Formation builder and comparison filters share the same panel. Bank pagination moves to the top with a return link below the list.
- Preserve English-first opt-in, French-only assessments, progress, playback checkpoints, all existing question content and AI integration.

## V17.13.3 — Optional English-first Questions audio

- Add a shared, saved opt-in English-first checkbox for Questions, including individual examples, Question Bank playlists, shadowing, continuous Q&A and translated Formation references. English uses the device's English voice; French role voices and slow controls remain intact.
- Keep quizzes French-only and count only confirmed French completion. Pause/resume retains the logical-line cursor; toggling pauses playback and uses the new choice on resume. No learning text or progress schema changes.

## V17.13.2 — Private B1 TCF speaking profile

- Add device-local profile import, sample/personal switch and removal for the existing six-topic B1 introduction and all 42 follow-up replies. The timed review uses the same personal models; no example answers during the interview.
- Keep personal biography out of the public source and progress exports. Add 31 public language glosses and 11 public vocabulary cards, reusing the existing cognate for créer; support a private local glossary. No change to earlier question IDs, learning content, progress or AI provider.

## V17.13.1 — B1-only TCF speaking

- Fix Exam Prep at B1 without changing the study level of other modules. Reuse the full existing B1 reading passage; add a concise six-theme model and aligned follow-up replies.
- Keep all 42 prompts and stable IDs, record B1 progress only and retain previous level buckets. Update Claude feedback to use B1.

## V17.13.0 — TCF Canada Task 1 speaking preparation

- Add Exam Prep in the existing Practice group, with Speaking available and the three other skills marked for later. Task 1 only; six bilingual introduction-builder themes, 42 follow-up questions with model answers and audio, review/self-ratings and a two-minute interview simulation.
- Reuse native Canadian French recognition, original voice recording/replay and optional Claude transcript feedback; timed mode hides hints and models. Session-only personal text/audio, no official score claims or new AI provider.
- Add per-level rehearsal, mock and question self-rating data using an optional backward-compatible backup field. Add 17 dictionary records and eight vocabulary records; preserve earlier content, IDs and progress.

## V17.12.5 — Core question patterns first

- Display the original core verb and question-word patterns before the supplementary everyday questions in Formation Lab at every level. Preserve all 56 guide patterns, style/audio order, exercise IDs, 507 continuous pairs and existing progress. Presentation-only change.

## V17.12.4 — Inversion-first formation, full Q&A coverage and one microphone

- Lead with inversion/direct questions, then est-ce que and everyday forms; add 26 bilingual pattern examples with normal/slow audio and rules. Make inversion available in the A0 builder without changing the legacy practice deck, stable IDs or progress.
- Add the 111 missing canonical intents to Continuous Q&A. Preserve its 396 original pairs, including 7 alternate exchanges, for 507 pairs covering 500 intents. New pairs use the current level's model reply; preserve the saved pair/round/line and resume old completed queues at new material.
- Replace separate recording and speech-to-text actions in Questions' conversation, ask and reply modes with one Speak/Stop action. Native recognition and original voice recording run in parallel when supported; no auto-grading. Maintain partial recording when recognition fails; offer record-only or host transcript-only fallback where available and keep wrong-script rejection.
- Preserve existing voice selection, automatic pagination, progress, English guidance and all lessons. Browser voice/microphone support varies.

## V17.12.3 — Natural male answer voice and simpler controls

- Preserve the legacy question voice resolution and its stored preference; use one automatically selected French male answer voice. Prefer advertised natural/neural/enhanced voice quality, with distinct speaker, Canadian French and provider/locale similarity as tie-breakers. No gender or actual audio-quality guarantee from browser voice metadata.
- Remove the voice dropdowns and swap; retain compact read-only voice labels, previews, speed, repeat, background, wake lock and resume. If no male voice is identified, disclose the French fallback; if the same male voice is best, disclose shared use.
- Existing question IDs, content, playback checkpoints and learning progress are unchanged. No new network service or API key.

## V17.12.2 — Question Bank automatic page advance and resume

- All/slow/continuous-conversation reference playback starts on the displayed page and follows the remaining filtered question bank. Optional current-page-only mode restores the previous behavior. Visible page automatically moves to the current intent, and existing follow-row scrolling remains optional.
- Pause or stop preserves a device-local per-level checkpoint with stable intent IDs, next line/style slot, repeat, page, speed and selection. Resume restores the original selection and exact unconfirmed line after reload, suspension or navigating away. A completed session clears its cursor; starting a new playlist replaces that level's saved session. Individual/scene audio and daily shadowing stay independent.
- Reconstruct heard-ID deduplication from completed lines when resuming so repetitions or interrupted playback don't inflate evidence. No content, mastery schema or backup migrations. Existing continuous Q&A checkpoint unchanged.

## V17.12.1 — Question and answer visual distinction

- Use shared blue question and green answer visual roles, visible role labels, role-specific playback outlines, and compact responsive dialogue cards. Apply to Continuous Q&A, upcoming pairs, Question Bank model replies and revealed practice answers. Preserve the English toggle, all audio and progress.

## V17.12.0 — Two-speaker Q&A and background listening

- Give question and reply playback independent French device voice settings, automatic distinct choices (Canadian French first), explicit preview, swap and unavailable-voice fallback. Apply to Continuous Q&A and Question Bank reference playback, including conversation exchanges.
- Allow reference playback to continue when the browser tab is hidden, optionally request a screen wake lock while visible and listening, and save the current continuous Q&A checkpoint locally. Stop on navigation, explicit pause/stop, microphone practice, or conflicting external audio. Real lock-screen/background behavior remains browser/OS dependent.
- No curriculum, provider, mastery history, or progress export migration. All 78 lessons and V17.11 content remain unchanged.

## V17.11.0 — Everyday conversation & continuous listening

- Integrate 398 caption exchanges (396 unique French Q&A pairs) in 16 existing topics, 331 new canonical question intents with three styles and model replies; reuse original IDs for known matches and accept source alternative wording/replies.
- Questions → Continuous Q&A plays every pair with 1–3 repetitions, global/slow French audio, timer-controlled gaps, topic and style filters, English toggle, position jump, pause/resume, cancellation and completed-listening progress.
- Add 92 vocabulary records, 1,616 dictionary keys and 45 beginner prompts in Basics; append selected reply sentences to Quick Review. Keep existing content and progress. Source captions were English; French is a learning translation, not the original audio.

## V17.10.2 — French recognition safeguards

- Explicit fr-CA/fr-FR browser recognition choice and optional browser-only microphone mode, with visible recognizer information and guidance for host language mismatch.
- Reject unexpected writing scripts before sending or grading speech; pause hands-free and preserve the current question and existing progress. Retain actual local recording when supported.
- Shared exercise microphone also checks recognized scripts. No automatic translation, progress migration, new provider, or pronunciation accuracy guarantee. Add regression tests for both recognizers and the wrong-script retry path.

## V17.10.1 — Topic Questions automatic advancement

- Advance the canonical question queue after accepted answers or questions, independently of microphone loop state or audio availability; retain manual controls and optional auto-next opt-out.
- Corrections, unclear replies and pronunciation shadowing remain paused. Correction-card retry in Topic Questions is assessed by Claude so a subsequently accepted reply advances normally.
- Recover from failed feedback playback without recording automatically; guard against late audio callbacks and preserve all existing progress.

## V17.10.0 — Unified Camille AI

- Group Learn, Conversation, Topic Questions and Pronunciation in one coaching workspace; retain both established tutoring and voice engines, guided scenarios, revision and legacy route aliases.
- Reuse all 169 canonical question intents / 507 forms, with 16 topics, three styles, two conversation directions and repeat-and-compare pronunciation. English guidance, normal/slow audio, real-recording playback, explicit reveal and corrections; hands-free advances only after accepted answers.
- Store level/direction-specific attempt summaries and topic/style resume cursors in `parlons-camille-questions-v1`; extend the existing backup with an optional, validated field. No conversation text or audio included in that progress.
- Preserve existing progress and V17.9 workbook repairs. Add deterministic queue, feedback and progress tests plus responsive browser scenarios.

## V17.9.0 — Saison Workbook repair

- Replace native modal answer reveals with accessible in-page feedback; separate checked correctness, alternative model comparison, self-rating and revealed answers.
- Fill 966 missing supplemental answer entries: 944 expected/model answers and 22 speaking examples. Correct selected invalid options, copied-answer leaks and malformed word-order tasks with display overrides.
- Preserve 121 original and 1,414 supplemental source rows and legacy progress IDs. Show 1,389 distinct supplemental rows by default; five repeated five-question documents remain explicitly accessible.
- Provide normal/slow French and English prompt playback where applicable, complete-sentence examples for simple cloze questions, listening modes, retry and combined workbook backup/restore.
- Extract workbook behavior to an offline-cached shared script; embed the same runtime in the standalone Artifact. Preserve Weak Areas integration, existing lessons and other modules. Added mocked regression and responsive test scenarios.

## V17.8.0 — Vocabulary Mastery

- Shared vocabulary library with optional independent CEFR filtering; curated everyday essentials.
- Configurable new-word and due-review batches, learn/recall flow, listening playback gate, self-rated speaking and pronunciation, browser-local recording, gender and contextual exercises.
- Interactive word connections and topic browser, normal/slow queued playback and practice, wordbook collection practice, skill-specific checked progress and separate self-ratings.
- Smart Revision uses studied words only; stable IDs, legacy modes, wordbook/progress and all 78 lessons retained.
- Vocabulary added to progress-file backups without invalidating older files; new optional local schema under `parlons-v142.vocabLab`. No recording blobs saved.
- Updated standalone build, service-worker cache, regression coverage and responsive-browser test scenarios.


## V17.7.0 — Curriculum Enhancement

- Expand nine lesson guides and four existing guides after the Rendez-Vous topic audit; retain all 78 lesson records.
- Add 70 Basics entries, 65 vocabulary entries, 365 offline dictionary entries, 23 Foundation items, 8 reading passages (24 comprehension questions), 9 question intents, 5 builder actions, 17 Quick Review sentences and 25 workbook exercises.
- Add normal/slow pronunciation contrast examples and three level-aware Claude speaking scenarios. Keep the existing navigation, Canadian French voice preference and English guidance.
- Verify prior data and history keys using the V17.6.9 inventory regression fixture; no progress migrations required. No publisher-owned PDF pages, exercises or media redistributed.

## V17.6.9 — Basics expression practice

- Add a discoverable Basics shortcut and Common phrases focus for the same 34 Vocabulary groups (120 expressions). Compare complete groups with usage, bilingual meanings and normal/slow individual or group playback.
- Integrate the existing listening, speaking recall, actual local voice playback and spaced review controls. Keep related alternatives out of listening distractors, and hide model answers during checks.
- Reuse 59 existing Basics IDs; add 61 missing entries (1,352 total). Preserve all existing items and progress, with optional group resume metadata; all groups remain independent of the selected study level.

## V17.6.8 — Similar expressions

- Add a compact Vocabulary quick filter for 34 common conversational intents and 120 expressions; English meaning, usage/register notes, normal/slow audio, favorites and whole-group bilingual search.
- Add offline recall accepting any taught expression for the selected broad intent, exact listening dictation and recognition. An unlisted synonym is not automatically a mistake.
- Reuse 53 stable vocabulary IDs, add 67 new entries and 55 exact dictionary entries; preserve all previous content, progress and filters.

## V17.6.7 — Full Learning Roadmap

- Remove the global A0–B1 picker from the Lessons catalogue and lesson pages; show all 78 lessons in four collapsible curriculum sections, with full-roadmap browsing and cross-section next/previous navigation.
- Preserve the independently selected study level across reference visits, record lesson practice at the lesson's original level, and retain level-specific Today resume alongside most-recent catalogue resume.
- Preserve all content, stable IDs, previous learning tools and shared Basics; other level-based tabs keep their current selector.

## V17.6.6 — Similar French sounds

- Add a separate Vocabulary quick filter for 40 close-sounding groups (90 forms), with individual pronunciation cues, bilingual examples, contrasting sound notes, normal/slow audio and contextual practice.
- Reuse 74 stable canonical IDs; add 16 missing vocabulary entries and 10 dictionary entries without rewriting existing records.
- Preserve the Homophones filter, all previous lessons, progress stores, backup formats, Claude-only coaching and static/Artifact deployment.

## V17.6.5 — French homophones
- Add the Vocabulary Homophones quick filter: 39 groups, 95 forms, contextual examples, approximate IPA/English pronunciation, normal/slow audio, search retaining whole groups, group-level recommended difficulty and close-sound labeling.
- Reuse 62 vocabulary IDs, add 33 missing forms and 35 offline dictionary glosses. Preserve original meanings, levels, IDs and independent learning stores. Contextual listening cloze, exact spelling, recognition and existing favorites/revision; keep ordinary speaking practice outside this filter.

## V17.6.4 — Everyday replies in Basics
- Add 45 missing replies and reuse 32 original Basics IDs. All 77 are accessible under Common phrases → Everyday replies; 1,291 shared entries, 14 categories. Preserve original categories, order and progress.
- Generate the reply metadata from canonical vocabulary during build. Add aliases, approximate pronunciation, context, normal/slow playback, recall, batch review and saved focus. Avoid equivalent English distractors for replies. Add offline cache asset and validation.

## V17.6.3 — Everyday replies in Vocabulary
- Add 49 new conversational replies; group with 28 existing entries (35 A0, 42 A1). Quick topic filter, English search aliases, English-friendly sound hints, usage notes and normal/slow audio. Preserve all existing IDs, meanings, levels and topics. Extend the local glossary and use existing practice and Wordbook history. [Validation](docs/validation/VALIDATION_V17_6_3.md).

## V17.6.2 — Colour agreement
- A0 Colors: add 15 rows of masculine/feminine singular forms, 30 bilingual example phrases, individual normal/slow audio for forms and phrases, plural and invariable rules, and four extra rule checks. Existing content IDs and progress are unchanged. [Validation](docs/validation/VALIDATION_V17_6_2.md).

## V17.6.1 — Article comparison examples
- Embed 30 bilingual examples with normal/slow French audio in the existing seven-row Articles comparison table. Distinguish shared forms by context, including plural food nouns, negation and quantity.
- Stack comparison rows into compact, labeled two-column groups on phones; existing tables, lesson assessments, IDs and progress remain unchanged. [Validation](docs/validation/VALIDATION_V17_6_1.md).

## V17.6 — Conversation Question Bank
- Reorganize Questions & answers into 40 ordered situations, with all 160 stable intents and 480 existing question styles. Next questions follow replies; no duplicate follow-up column.
- Preserve model answers at A0/A1/A2/B1 and optional negative alternatives. Highlight the active study level; show B1 current wording when applicable. Nine expanded reference-only replies replace question tails with statements; existing practice models are not removed.
- Play an exchange, a scene or page with normal/slow audio, all-style question→reply or continuous current-level conversation, adjustable pauses and repeats. Keep English visibility, search, asking/answering practice, weak areas, and all existing progress keys. [Validation](docs/validation/VALIDATION_V17_6.md).

## V17.5.1 — Basics question-style tooltip
- Add a compact keyboard/touch-friendly three-style info disclosure to all 104 Basics everyday questions, on the focused question and browse cards. Everyday speech, est-ce que and inversion are curated, with normal/slow audio for each. Notes explain natural contextual exceptions.
- Hidden during listening and speaking recall until response is submitted or revealed. Existing question IDs, totals and progress remain unchanged; style playback is reference-only. The separate Questions module is unchanged. [Validation](docs/validation/VALIDATION_V17_5_1.md).

## V17.5 — Complete Basics Academy
- Expand the shared Basics library from 347 to 1,246 entries across 14 categories. Retain every existing stable ID; correct the ü example to revised French spelling aigüe. Add core article/elision, preposition, adverb and reusable sentence-pattern practice.
- Include complete 0–100 number coverage and chronological filter, 101 verbs with audible present forms for every applicable pronoun, 307 everyday nouns, full examples for nouns, 104 daily questions, 149 phrases and 43 short conversations.
- Separate browsing position from actual listening and self-rated speaking confidence. Show category/batch totals, configurable batches, search and topic filters, shuffled listening checks, hidden-answer oral recall and two-turn role-play with recording/replay. Local spaced-repetition schedule and due review; preserve original progress key and schema.
- Expand exact offline dictionary glosses/conjugations (200 new keys) and approximate lexical sound hints. The model remains Canadian-French-preferred browser audio; no new provider or automatic assessment. [Validation](docs/validation/VALIDATION_V17_5.md).

## V17.4 — Guided-first, Responsive Learning & English–French Cognates

- Prioritize the daily guided session and focused listening/speaking activities. Keep full reference libraries, sentence tools and optional coaching controls available on demand.
- Consolidate review, weak areas, readiness and module evidence inside My Progress; maintain existing routes and backups. Group Learn and Practice on desktop and mobile; keep one level selector, except shared Basics.
- Improve compact bilingual reading, vocabulary and question layout, touch targets, overflow and pronunciation/reference navigation. Embed workbook with content-driven height, retain standalone view.
- Add 392 classified English–French word entries in Vocabulary: 322 true and 70 false/partial friends, visible English-friendly sound hints, 115 bilingual examples, filters in Explore and Practice, and offline dictionary support. Reuse 232 existing vocabulary IDs; append 160 missing typed/phrase entries.
- Preserve all existing canonical data files, 78 lesson IDs, original engines and local progress schema; add no AI provider. Add automated responsive Chromium checks (with screenshots as CI artifacts), and rebuild standalone HTML. [Validation](docs/validation/VALIDATION_V17_4.md).

## V17.3 — Unified Learning Experience

- Full-width shared learning canvas, compact grouped/collapsible desktop navigation, five mobile categories with scoped menus, and one Camille entry with Tutor / Speaking partner modes.
- Today prioritizes the saved guided session, resume lesson, real due-review and weak-area counts, and six quick-practice destinations. Independent daily plan and studio retained.
- Central header Settings (voice speed, text size, theme and progress/backup route); dismissible context-aware Camille overlay; one study-level chooser; mobile-safe controls, focus indicators and reduced-motion styling.
- Vocabulary compact bilingual cards with expandable rich information and all original actions, Quick Review as the Sentence Lab entry, four Question workspace groups with daily practice submodes, and denser level progress grid.
- All original routes, 78 lesson IDs, data files and progress storage retained. No provider or Worker changes. [Validation](docs/validation/VALIDATION_V17_3.md).

## V17.2 — Focused Lessons

- Use the available study canvas for all Lessons pages: narrower existing app navigation, no permanently reserved AI panel, context-sensitive floating Camille coach on demand. Other modules retain their existing coach behavior.
- Replace the permanent course sidebar with a closed-by-default in-place lesson roadmap. Group the catalogue into responsive compact columns, combine level/audio controls and lesson header, and remove nested main/aside and fixed-bottom navigation styling conflicts.
- Responsive rule/exception grids, wide comparison tables, compact bilingual model cards (normal/slow audio retained), flexible stage/assessment controls, and collapsible related learning. Small screens stack content and keep touch-size controls.
- Preserve all 78 lesson IDs, source content and five stages, legacy exercises, progress, AI and existing navigation. No data migration. [Validation](docs/validation/VALIDATION_V17_2.md).

## V17.1 — Shared Basics

- Hide the global level picker only in Basics; the chosen level for other modules stays unchanged. Expand 128 starter entries to 347 shared entries in 11 organized categories, with all original IDs and texts preserved.
- Letter/accents names and model sound words, days/months/time, everyday words/adjectives, pronouns/articles, polite questions and short dialogues; normal/slow single-entry and full-category playback, plus complete example queues.
- Category confidence progress, listening checks after completed audio, local recording/replay and difficult-item review. New Basics evidence is stored independently, not counted against A0–B1 readiness or level Weak Areas.
- Migrate legacy Basics category and index to stable item ID, preserve history, include optional Basics data in the existing local progress backup. Keep previous A0 records unchanged.
- Add 16 precise offline dictionary glosses and 6 vocabulary records. No new menu or provider. [Validation](docs/validation/VALIDATION_V17_1.md).

## V17.0 — Learning Academy (first curriculum release)

- Rebuild the Lessons catalogue and all 78 layouts into an ordered course roadmap and distinct learning, bilingual examples, practice, assessment and reference stages. Source IDs, original learning activities and progress keys remain.
- Expand all ten A0 lessons and 14 priority grammar lessons: 337 bilingual model entries, 106 rule checks, article/elision/quantity comparisons, -ER spelling changes, -IR/-RE present-tense comparison, and targeted cross-reference links. Other 54 lessons retain their original content and are explicitly marked for future expansion.
- Add normal/slow model audio, contextual links, local lesson assessment/resume tracking, optional Academy backup field, and nine reviewed dictionary additions plus four vocabulary entries.
- Original imported notes remain in a separate archival reference. No new AI provider, and no main-menu additions.
- [Validation](docs/validation/VALIDATION_V17_0.md).

## V16.9 — Question & Conversation Mastery

- Expand to 160 everyday intents and 480 styles, preserving all prior IDs; 160 sample reply sets, 63 negative alternatives, and related follow-ups. Prefer vous.
- Add 16 guided offline conversations, optional Camille handoff, dictation, 12 statement transformations and eight common mistakes. Add a 15-minute, level-specific daily workout and review dashboard.
- Add Q→A playback, adjustable pauses and repeats, style selection and optional scrolling. Keep normal/slow audio and the V16.8 row-major playback fix.
- Preserve the original question-progress key, add optional daily and reply fields, and map 68 new question/reply vocabulary entries offline.
- [Validation](docs/validation/VALIDATION_V16_9.md).

## V16.8 — Question Bank page playback fix

- Play page and Slowly in three-style comparison queue every displayed question in row order: everyday speech, est-ce que, inversion, then the next question. Highlight the current style. Stop, filtering, page changes and errors cancel queued playback. Active level evidence and other reference modes remain unchanged.
- [Validation](docs/validation/VALIDATION_V16_8.md).

## V16.7 — Question Bank: Polite Styles

- Extend the everyday Question bank to 96 intents across 16 topics (six per topic), with all 288 style models in a compact comparison and 384 active level forms. Prefer vous for direct address in the bank and Formation guide; keep natural non-address pronouns.
- Preserve the original 320 forms in Earlier examples and accepted recall, all 80 original IDs and level-scoped history; add 16 question intents including why, who and everyday situations.
- Add 4 dictionary entries and resolve reflexive elided inversion; normal/slow audio, English toggle, search, review, play page, level comparison and listening/recall remain.
- [Validation](docs/validation/VALIDATION_V16_7.md).

## V16.6 — Question Style Comparison

- Expand the existing Formation lab comparison into a responsive, filterable table of 122 compatible verb/question combinations across 28 verbs. All six core WH families appear on the first page, with English meaning, three styles (where supported), and normal/slow audio on every French question.
- Add à qui, avec qui, and useful how combinations. Preserve earlier exercise IDs, add compatible practice prompts, retain the shared Study level, and keep all learning modules and saved progress.
- [Validation](docs/validation/VALIDATION_V16_6.md).

## V16.5 — Question Formation Lab

- Add a Formation lab inside Questions: 30 explained patterns, English examples, normal/slow Canadian French preference, controlled question builder with 28 verbs, curated complements, 9 subject pronouns, 6 tenses and 3 styles. Global level controls practice; full comparisons remain available.
- Add word-order, listening and speaking/typing exercises with concealed model answers, actual local voice recording and replay, alternative matching, per-level progress, repeat-later, Weak Areas, optional Claude feedback and question-led speaking partner.
- Audit 121,680 parameter combinations (30,960 distinct French question forms), 2,772 distinct word tokens; add three dictionary keys and one vocabulary expression, and resolve elided inversion combinations such as qu’aime-t-il. No changes to the earlier bank, lessons or storage keys.
- [Validation](docs/validation/VALIDATION_V16_5.md).

## V16.4 — Everyday Questions and unified study level

- Replace the mixed Question Mastery screen with 80 practical question intents, four levels of wording per intent (320 distinct forms), 16 daily-life topics, comparison reference, search, normal/slow playback, repeat-later list, listening comprehension, speaking and conversational reply modes.
- Preserve general lesson exercises and sentence recall in Sentence Mastery, not in Questions. Previous result storage is unchanged; new question progress is separate per study level.
- One top-level A0–B1 selector controls app practice. Remove redundant sidebar, dashboard, lesson, vocabulary, sentence, quick review, tutor, partner and adaptive selectors; retain scope filters and reference comparisons.
- Add 44 offline dictionary mappings and 19 vocabulary records. 78 lessons, 44 reading passages and 128 Basics entries remain unchanged.
- [Validation](docs/validation/VALIDATION_V16_4.md).

## V16.3 — Reading workspace & Basics

- Reading uses the full width of the learning surface, an expandable compact passage library, a quick selector, previous/next and a direct introduction link. Optional English columns and continuous French display, with normal/slow playback preserved.
- Add four level-specific introductions using the fictional name Arjun and the supplied background, plus comprehension questions. All 40 older passages remain. Optional private local pack import and separate personal passage progress.
- Add My learning → Basics: 128 curated audio-first entries across five categories, normal/slow audio, example playback, continuous category playback, local microphone record/replay, self-rated recall, repeat-later filter, and checked listening. No extra AI provider or paid dependency.
- Preserve 78 lessons and stable previous IDs. Add 16 dictionary mappings and 80 vocabulary records. [Validation](docs/validation/VALIDATION_V16_3.md).

## V16.2 — Reading & Listening (based on V16.0)

- Add a dedicated Practice Lab module for 40 graded passages, 316 bilingual text groups and 85 comprehension checks. Includes the learner-supplied sample themes, corrected shopping phrase, tenses made consistent for travel and a fictionalized B1 personal introduction.
- Normal and slow sequential passage playback, individual line playback, active line highlighting, English toggle, topic/title search, listen-first answer concealment, comprehension feedback, local 30-second recordings and self-checks.
- Per-level resume, reading and listening evidence, Weak Areas integration, progress backup, optional private local personal text. Add 266 offline dictionary keys and 115 vocabulary entries without altering earlier entries.
- Preserve all 78 lessons and Claude-only coaching; V16.1 multi-provider AI is not included. [Validation](docs/validation/VALIDATION_V16_2.md).

## V16.0 — Conversation First Learning Path

- Today now offers a level-specific, persistent guided session with five activities and a recommended 30-minute allocation. A0 starts with greetings and simple core-verb starter phrases; independent lessons remain unchanged.
- Retrieve due and weak targets, study patterns, answer audio-first comprehension choices, practice spoken recall with real local recording and replay, then open a lesson-aligned Camille conversation. Record-only and self-check paths remain distinct from checked transcript evidence.
- Guided sessions and spaced-review history are stored separately per level, with JSON backup/restore. Every seventh finished session is a review; next-day progression requires listening and speaking practice rather than merely skipping a session. Claude can be skipped.
- Readiness defaults to meaning-based listening comprehension; the original dictation mode remains selectable. Both are learning indicators, not official certification.
- All existing 78 lessons, dictionary and vocabulary entries, independent modules, existing storage keys and hosting paths retained. [Validation](docs/validation/VALIDATION_V16_0.md).

## Repository maintenance — V15.4

- Organized validation reports, coverage audits and historical documentation under `docs/`; tests under `tests/`; audit utility under `scripts/`.
- Added a concise repository README, development and agent instructions, architecture, data/progress and deployment guides, and a suggested roadmap.
- Added deterministic generation of the legacy HTML entry and Claude standalone from canonical source, and a single automated validation command. The generated HTML matches the existing V15.4 bytes.
- Kept all application and Worker file paths, lesson content, dictionary, source code, and storage identifiers unchanged. No new learning version or external deployment.

## V15.4 — Level Mastery and Guided Learning Path

- A0/A1/A2/B1 study paths, daily plan and level-specific lesson resume; six-skill mastery and 24-task readiness checks per level.
- Scoped practice, cumulative review, level-aware Claude coaching and microphone diagnostics/fallback.
- 13 new contextual dictionary entries and 12 new vocabulary entries; all previous lessons and dictionary entries preserved.
- [Validation and known limitations](docs/validation/VALIDATION_V15_4.md).

## Earlier releases

| Version | Highlights |
|---|---|
| V15.3 | Hands-free partner, original-recording review, optional acoustic assessment |
| V15.2 | Expanded phrases, examples/batch audio and dynamic speaking partner |
| V15.1 | Compact Foundations, tense and row/column playback |
| V15 | Foundations Mastery, unified conjugations and spaced review |
| V14.9 | Offline dictionary mastery and lookup |
| V14.8 | Sentence recall recording and playback |
| V14.7 | Daily Quick Review batch playback |
| V14.6 | Daily sentence batches and recall |
| V14.5 | Expanded smart generator and translations |
| V14.4 | Navigation consolidation |
| V14.3 | Application shell redesign |
| V14.2 | Vocabulary and Question Mastery |
| V14.1 | Sentence Mastery Lab |
| V14 / V13.8 | Learning studio, expanded lessons and numbers |

Consult the archived README and original reports for exact historical scope and test limitations. This summary does not imply every historical claim was independently reverified.
