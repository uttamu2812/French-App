# Learning data and local progress

## Canonical content

- `data/content.json`: lesson, card, vocabulary, sentence exercise, grammar, sound and dialogue data. Current schemaVersion is 1. Preserve stable lesson, card and vocabulary IDs. V15.4 contains 78 lessons (10 A0, 47 A1, 12 A2, 9 B1) and 4,151 vocabulary entries.
- `data/dictionary.json`: normalized French lookup keys with English glosses, base forms and pronunciation information where available (9,843 entries at V15.4). New content should be audited for inflections, contextual phrases and missing words. Avoid silently replacing existing meanings or inventing pronunciation.
- `data/a1plus_exercises.json`: structured supplemental exercises; source workbook is `saison-practice.html`.
- `modules/foundations-data.js`: curated verbs and forms, pronouns, articles, prepositions, adjectives, adverbs, questions, connectors and common phrases.
- `data/reading.json`: Level-tagged bilingual passages and comprehension options, stable passage IDs and evidence line indices.
- `modules/sentence-lab.js`: curated generation rules, review sentences and recall workflows.

V17.6.3 adds optional reply metadata (everydayReply, replyHint, replyNote, replyAliases, replyOrder) to vocabulary records; the secondary Everyday replies topic does not change existing primary topics, stable IDs or progress.

V17.7 adds original curriculum records with the `curriculum-v177-*` and `basic-v177-*` prefixes; supplemental workbook question IDs include the unit ID. Previous lesson records, Basics IDs, foundation row positions, Quick Review indices, question IDs, reading IDs, dictionary entries and vocabulary IDs (including generated cognates) are retained. Existing ordinal Basics entries are grouped under a new topic without changing their IDs. Explicit level tags on new foundation entries apply only to those entries. No new local storage key or schema migration is required.

V17.9 adds an inline JSON answer-overlay in `saison-practice.html`, keyed by the existing supplemental module and row index (e.g. `14-0`). Source arrays remain unchanged; display corrections and missing solution models are overlay metadata. Five duplicate sections are excluded only from default browsing and the progress denominator; their historical records remain available.

Changing canonical JSON requires rebuilding the standalone Artifact. Historical reports under [coverage](coverage/) are evidence of past audits, not an assurance of complete coverage for future dynamic Claude vocabulary. Existing assets/data paths are preserved for offline caching.

## Local storage (current keys)

| Key | Responsibility |
|---|---|
| `parlons`, `parlons2`, `parlons_ts` | Known cards, primary progress/logs and legacy backup stamps |
| `parlons11`, `parlons-rate` | Learning studio and global audio rate |
| `parlons-resume-v143`, `parlons-resume-by-level-v154` | Lesson resume |
| `parlons-theme-v143`, `parlons-coach-v143` | Theme and tutor panel |
| `parlons-v142` | Vocabulary/wordbook and question mastery |
| `parlons-adaptive-v1`, `parlons-weak-v1` | Adaptive review and Weak Areas |
| `parlons-foundations-v15` | Foundations exercise history / revision |
| `parlons-sentence-lab-v1`, `parlons-quick-review-v1`, `parlons-daily-sentences-v1` | Sentence practice, saved sentences, daily batches/results |
| `parlons-question-formation-v1` | Per-level formation exercise history: checked word/model matches, recognized spoken matches, checked listening, self-ratings, review state and custom builder prompt parameters. Voice clips are session-only; no automatic upload. |
| `parlons-camille-questions-v1` | AI question attempts per level/direction/canonical intent/style, last status, source, assisted flag, timestamp and topic/style resume cursor. No voice clips or transcripts in progress. |
| `parlons-conversation-questions-v1` | Separate question intent activity by level: completed model audio, checked listening, curated model matches, and self-rated review confidence. Voice recordings are session-only. |
| `parlons-basic-v1` | Shared Basics category, stable item ID/index, completed playback, self-rated confidence, checked listening counts, last listening result and recording attempt count. |
| `parlons-reading-intros-v1` | Optional local four-level introduction override; not included in reading progress export. |
| `parlons-reading-v1` | Separate level-scoped passage resume, completed playback, self-practice and latest comprehension results; optional locally saved personal text. Audio clips are session-only. Export includes the saved personal text. |
| `saison-listening-v4`, `saison-extra-v5` | Workbook records retain existing index IDs and value/correct fields; optional revealed, self, checkedValue, feedback and lastEvidence distinguish attempts. Workbook-specific JSON v2 exports both maps, accepts legacy original-only files, and merges matching entries. |
| `parlons-guided-v16` | Guided sessions, level-specific history, spaced-review schedule and lesson coverage. Separate export/import, no recordings. |
| `parlons-level-path-v1` | Level selection, checked targets, activity, readiness history |
| `parlons-dictionary-cache-v149` | Locally cached user-triggered Claude lookup suggestions |

IndexedDB `parlons-recall-audio-v1` holds explicitly saved recall audio; `parlons-fs` supports linked progress-file handles where allowed. The speaking partner's latest voice clip is in-memory. It is not automatically uploaded to external assessment. See the V15.4 validation for specifics.

Storage is per browser profile and origin, not a cloud user account. Progress exports are separated by module at present; export the relevant existing progress, adaptive, Foundations and level mastery JSON files. Recordings are not embedded in those JSON backups. When moving device/host, import supported backups instead of assuming data follows the account.

Never clear or rename these keys casually. For any schema evolution add a versioned migration that preserves original data and a test on old progress shapes. Historical unlabelled results must not be assigned a guessed level. Keep self-rated/AI evidence distinct from objectively checked evidence. Don't push personal records, voice or API credentials into the public repository.

V16.7 question bank keeps the 80 original intent IDs and prior model wording as accepted reference alternatives. Sixteen new intents have new IDs; existing level evidence and storage keys are unchanged. The active level models prefer vous, and the reference style comparison does not change the selected level.


## V17.0 Academy lesson tracking

parlons-academy-v1 stores a versioned object keyed by stable source lesson ID, with last stage, best new lesson-assessment fraction and completed assessment count. It does not replace historical card/lesson/Weak Areas records. The original level-scoped lesson-resume indices are retained because source order is unchanged; the visible roadmap sorts by stable ID. The existing progress JSON format version stays at 1; a new optional academy field is included and validated on restore. Loading an old backup without the field leaves current Academy data unchanged. New checked examples feed the established Weak Areas/skill evidence path. Scores are lesson checks, not formal CEFR or pronunciation scores.

## V17.1 Shared Basics

The key `parlons-basic-v1` is retained. Its version-2 object migrates the old category/index via the 128 original items to their stable IDs and new categories, preserving heard/confidence/checks/correct counts. The 219 new IDs are distinct. Recording counts and the last checked listening result are new fields; no last-result inference is made from older totals. Completed audio, confidence ratings, listening responses and recording attempt counts stay in Basics (no newly asserted CEFR evidence or level Weak Areas writes). Historical A0 activity and Weak Areas are left unchanged. Progress is shared at all levels and has an optional `basics` field in the main local progress file; older files with no field leave Basics untouched. Recordings remain session-only, never in the backup.


## V17.3 workspace consolidation

Presentation only: existing route aliases (including partner, weak, wordbook and studio) continue to resolve. All storage keys, progress evidence, guided-plan dates and recording retention are unchanged. The former persisted coach-open preference is retained in storage but is no longer read; panels start closed without reserving layout space. Settings still use the existing global audio rate, vocabulary font and theme keys. Backup shortcuts point to existing module exports; there is no new unified backup schema.

## V17.4

Presentation consolidation and additive cognate metadata: no existing content IDs, canonical data files, storage keys, stored learning evidence, recording retention or export/import schemas are migrated. Temporary disclosure state is in memory. Progress subviews continue to read the original stores; independent module backups remain independent. No AI provider or audio upload configuration is added.

392 cognate records reuse 232 old vocabulary IDs and append 160 deterministic new IDs at startup. The recommendation level is used by cognate practice, not by historical evidence or original vocabulary browsing. Existing `parlons-v142` records and favorites remain keyed by the same IDs; an existing French form remains accepted as a practice answer. The base dictionary keys/meanings/IPA are retained; 376 additional exact entries and supporting example forms are available in memory, offline. No new storage schema or AI dependency.

## V17.5 Basics Academy

All 347 existing Basics IDs remain valid; new IDs use the `basic-v175-` prefix and section/index or numeric value. The `parlons-basic-v1` version-2 object accepts optional `batchSize` (5, 8, 10, 15, 20; default 15) and optional item `dueAt` (epoch milliseconds), `streak` (successful self-rated recall sequence), `recalls` (rated recall attempts). Old ready items without a review date are eligible for review; old listening/recording/confidence values stay unchanged. The category/itemId resume is preserved across filtering; topic/search/mode are session controls. The library grows without resetting the user's prior numerator. Browsing position is not learning evidence. Shared practice still does not modify level-scoped readiness or Weak Areas. Audio recordings are session-only and never exported. The 1–30-day schedule uses local time-independent epoch dates and remains self-rated.


## V17.6.4 Basics everyday replies

The build derives `modules/basics-replies.js` from canonical Vocabulary reply records. Match normalized French to existing Basics rows, preserving their IDs and original topic/category; 45 unmatched records receive stable `basic-reply-<vocabulary-id>` IDs. The secondary focus references the same existing rows, not copies. The version-2 Basics backup accepts optional `replyFocus: true` to restore the last selected reply inside Common phrases; absence preserves existing migration behavior. Vocabulary and Basics retain their independent existing progress stores.


## V17.6.5 French homophones

39 groups reference 95 stable canonical vocabulary IDs. Existing 62 records are left intact; 33 missing forms use `homophone-v1765-<group>-<ordinal>` IDs. Group records are overlays (specific meaning, spelling, usage and recommended level), not a second progress store. The `parlons-v142` favorites and skills stay keyed to original IDs; homophone practice records contextual spelling/listening checks. The group filter and its selected group are transient. Three groups are marked as close sounds rather than guaranteed identical in Canadian French.

## V17.6.6 similar sounds

40 groups reference 90 stable canonical IDs. 74 existing entries are reused without changing their source data; 16 new IDs use `similar-v1766-<group>-<ordinal>`. All previous vocabulary, dictionary and cognate IDs are retained. Group cards overlay specific meanings and phonetic cues; practice and favorites retain the existing `parlons-v142` storage key. Group selection is transient, and no progress migration is required.

## V17.6.7 full curriculum

No storage schema changes. The existing most-recent lesson and per-level resume keys remain compatible. A lesson may be visited without changing the stored study level. New lesson activity is filed against the lesson's original level, while earlier activity remains untouched. The catalogue resume uses the most recently opened lesson; Today uses the selected level.

## V17.6.8 expression alternatives

120 phrase members reuse 53 canonical vocabulary IDs and add 67 new `expression-v1768-<group>-<ordinal>` IDs. 55 missing exact dictionary/phrase entries were added without modifying old entries. Recall uses the canonical ID of the expression actually recalled. Listening is exact spelling (punctuation and casing ignored; accents retained). Unlisted recall/English alternatives are not recorded as errors; known correct recall uses existing vocabulary spelling progress and correct recognition the existing recognition skill. No new storage key or migration.

## V17.6.9 Basics expression focus

The existing `parlons-basic-v1` version-2 progress format gains an optional `expressionFocus` group ID for resuming a group. All 1,291 prior Basics entries and IDs remain unchanged; 61 new `basic-expression-<vocabulary-id>` rows extend the inventory to 1,352. The 34 groups reference 120 distinct Basics IDs. Listening, confidence and scheduling data are written to their usual per-item records, not duplicated into a group store. Old backups remain valid; other level-specific and Vocabulary progress are untouched.

## V17.10 Camille AI question progress

The canonical Questions bank is unchanged. Camille reuses its 169 intent IDs and three style keys, and tracks the resulting 507 forms separately for each selected A0–B1 level and practice direction (answer, ask, repeat). The most recent AI feedback status is not a formal CEFR result or an acoustic pronunciation score. An explicitly revealed model is marked assisted on the next attempt. Skipping updates the resume cursor, not the attempt count. New optional `camilleQuestions` in the existing progress backup is validated and restored independently; old backups without it leave the new store alone. Only summary fields and stable queue cursors are loaded or saved. The existing Weak Areas, tutoring, conversation, voice recordings and other progress paths remain separate. The conversation transcript export remains an explicit user action.


## V17.11 everyday Q&A
Source exchange IDs are stable `qa-###`; `source` records the one-based caption-pair ordinals, not timestamps. Canonical new question IDs have `qa-q-*` prefixes; older IDs, levels and models stay as-is, with accepted extra forms and alternate replies. Continuous playback records completed pair listening against the canonical intent in the current level's existing question progress. It does not mark speaking or assessment mastery. Playback cursor and settings are session-only, and no source media or private transcripts are stored in progress. New Basics and vocabulary IDs are appended; Quick Review appends rows and preserves old indices. No schema migration.


## V17.12 Q&A local playback preferences

Since V17.12.3 the legacy question and answer voice preference fields remain readable/writable without migration: both preserve the old automatic question resolution, but the old answer preference no longer controls answer playback. Answer voice is derived automatically from device voice metadata; no new preference or progress fields.
`parlons-qa-player-v1` stores the two preferred browser voice URIs (or auto), background and screen-awake flags, the continuous topic/style/repeat/speed/gap/English settings, stable pair ID, next line (question or answer), repeat index, level and completion flag. It is independent of progress and is not exported as mastery data. Save only after completed lines and on controls/leave. Restore without autoplay; a partially played line is replayed. If the study level changes, partial pair repetition is reset before listening in the new level so completed evidence stays level-scoped. Existing `parlons-conversation-questions-v1` remains unchanged. No recordings or audio blobs stored for these preferences.


## V17.12.2 Question Bank reference playlist

`parlons-question-bank-playback-v1` is a separate versioned localStorage preference and one unfinished reference playlist per A0–B1 study level. It stores the automatic-page-advance preference; each session stores the stable ordered question IDs, topic, search string (max 500 characters), review filter, display mode, style, repeat count, pause, speed, row-follow flag, automatic advance flag, and next uncompleted item ID/round/style slot/page. No recorded audio or assessment data. New playback replaces the current level's saved session; finishing clears that level's cursor; pause, stop, audio failure, navigation, or interruption retains the last confirmed cursor. Restore with explicit Resume (never autoplay), reapply saved reference selection and verify remaining IDs still belong to it; if the review filter removed a remaining item, begin a new session. The queue prefix reconstructs heard-ID deduplication for that session; historical progress keys/backup schema and Continuous Q&A storage are untouched. Daily shadow and individual/scene playback do not replace this checkpoint.


## V17.12.4 complete Q&A and combined question capture

The same `parlons-qa-player-v1` checkpoint is retained. The optional `coverage: 2` flag marks the expanded queue. The 396 source pairs keep the same IDs and order; 111 supplemental pairs use `bank-<canonical intent ID>` and are appended in bank order. A legacy unfinished cursor restores normally. A legacy completed queue with supplemental pairs in the saved topic starts at the first added pair, paused until explicit Resume. No mastery keys or counts are migrated or reset. The seven extra source exchanges are retained, while the heard summary counts canonical intents. Formation drill IDs, order, styles and history are unchanged.

Questions ask/reply/conversation use one temporary capture session, retaining the actual microphone clip in an object URL and a separately recognized, editable transcript. Neither is written to the progress backup; clips are revoked on retry, navigation, level change or explicit deletion. Browser recognition may use the browser's online service, and host fallback provides text only. Wrong-script transcripts do not become answers or evidence; partial clips remain available. No automatic submission or pronunciation score.


### TCF Canada Exam Prep (V17.13.0)

`parlons-exam-speaking-v1` stores `{version:1,levels:{A0:{mocks:int,intros:int,ratings:{[questionId]:"review"|"confident"}}, ...}}`. The 42 stable IDs are scoped `tcf1-<theme>-<nn>` and counts/ratings are independent for each global study level. These are self-reported practice and completed/ended mock sessions, not checked acoustic or CEFR/NCLC evidence. `examSpeaking` is an optional additive property in exported progress v1; older files omit it and therefore do not overwrite existing exam progress. The six-part draft, recognized/typed text, mock replies and object-URL audio remain in memory (cleared on navigation or change of level); they are never saved to a progress file. Optional explicit Claude feedback sends only the text to the existing host. Browser recognition may use its vendor service. No new server or automated audio upload.

V17.13.1 fixes Exam Prep to B1 regardless of the global study level. The existing B1 bucket is used for new history; any A0/A1/A2 buckets are preserved verbatim for backup compatibility and are not reclassified. The full public B1 Arjun introduction is read directly from `data/reading.json`; the short six-theme model and illustrative answers are adapted from that biography. Private imported introductions remain in Reading & Listening until the learner chooses to enter their own draft.

### V17.13.2 private exam profile

`parlons-exam-profile-v1` is a separate optional localStorage record `{profile,enabled}`. JSON import requires `schemaVersion:1`, `kind:"parlons-exam-speaking-profile"`, `introduction` keyed by the six existing theme IDs (`identity`, `work`, `french`, `family`, `leisure`, `plans`), `fullIntroduction`, and `answers` keyed by all 42 stable TCF IDs. Each text record has `fr` and `en`; replies may additionally have a short English `note` to verify suggested information. Import validates keys, text lengths and scripts, and renders escaped text only. It keeps the public models intact and uses the local overlay for audio and review when enabled. Remove deletes the profile from localStorage where available. The original private JSON file is the portable backup; profile content and notes are never part of general progress exports. Other users of the same browser profile can access localStorage, and only explicit feedback sends the learner's actual reply to the existing Claude host.

The optional profile `glossary` has at most 60 lowercase normalized French keys, each with `fr` and `en`. These entries resolve only while the personal Exam Prep profile is active; they are not sent to smart revision or cached as Claude dictionary suggestions. Other dictionary entries retain their existing behavior. Explicit Claude feedback or context requests may include selected personal text, and browser recognition may use the vendor service.


### V17.13.3 Questions language playback

`parlons-question-english-audio-v1` is a device-local boolean string (`true` opts in; missing or anything else is French-only). It is separate from text visibility, level mastery and progress backups. Question Bank and continuous Q&A keep their existing logical question/answer cursors. In bilingual mode, English precedes French; only successful French completion advances a line. An interruption between languages resumes from the start of that logical line. Changing the option pauses playback and existing Resume uses the new setting. Comprehension/dictation prompts remain French-only; no transcript, recording or external API is added.

### V17.14 navigation and workbench

Exam Prep is a top-level workspace. The displayed progress bar reads the existing B1 self-rated question count out of 42 and never represents an exam grade. No progress IDs, schema, storage keys, level attribution or profile handling changed.

### V17.14.2: Revised profile and practice priorities

The Most frequent category is a view of 12 existing question IDs, not a new rating bucket. It counts self-ratings within that subset. Import/export continues using the same 42 IDs and six theme IDs; a locally imported personal profile still overrides the public model answers. For revised standard A1/A2/B1 introduction quizzes, comprehension is saved under the existing results map using keys `<passage-id>-quiz-v17142` and distinct weak-area prompt keys. The original result records, prior checked answers, practice flags and listening counts are retained; only current quiz statistics use the revised evidence keys. The A0 questions and private introduction evidence keys are unchanged. No backup schema migration is required.
