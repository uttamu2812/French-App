# Architecture and feature ownership

Parlons is a dependency-free static web/PWA application. It has one modular source and two generated HTML derivatives. No framework or backend is required to study the built-in lessons.

```mermaid
flowchart TD
  Index["index.html (canonical shell)"] --> App["app.js: application state and navigation"]
  App --> Modules["modules/ and studio.js"]
  App --> Data["data/*.json"]
  App --> Workbook["saison-practice.html"]
  Modules --> Store["Browser localStorage / IndexedDB"]
  Modules --> Audio["Browser TTS, speech recognition, recorder"]
  Modules --> Claude["Claude Artifact host (when available)"]
  Modules -. "Opt-in acoustic assessment" .-> Azure["Optional pronunciation Worker"]
  Source["Canonical shell, JS, CSS, JSON, workbook"] --> Build["scripts/build_artifact.py"]
  Build --> Legacy["parlons.html"]
  Build --> Artifact["Parlons_Claude_Artifact.html"]
```

## Where to change a feature

| Area | Owner | Relevant checks |
|---|---|---|
| Learning Academy catalogue, focused lesson canvas/roadmap, stable-ID course ownership, expanded bilingual rules, practice and lesson score/resume | modules/academy-data.js, modules/academy.js, app.js | test-academy.mjs, test-shell.mjs |
| Unified shell, desktop/mobile category navigation, global panels, original lesson activities, sound chart, number tables, legacy study, core progress, Claude bridge | `app.js`, `index.html` | `test-shell.mjs`, `test-level-path.mjs` |
| Full-width shared layout, themes, mobile, audio controls | `styles.css` | Browser layout checks (manual) |
| Shared Vocabulary / Wordbook / original lesson drills; daily batches, connections and revision | `modules/mastery.js`, `modules/vocabulary-lab.js` | `test-vocabulary-lab.mjs`, shell and grouped vocabulary checks |
| Continuous Q&A, source exchanges plus uncovered canonical intents, level-specific replies and optional English-first playback | `modules/everyday-qa-data.js`, `modules/questions.js`, `modules/question-audio.js`, existing question/Basic/Sentence data | `test-everyday-qa.mjs`, `test-question-audio.mjs` |
| Contextual top Questions controls, everyday question bank, cross-page reference playback and per-level resume, curated three-style reference, ordered scenes, recall, listening and combined voice/transcript capture | `modules/question-data.js`, `modules/question-conversation-data.js`, `modules/questions.js`, `modules/partner-voice.js` | `test-questions.mjs`, `test-question-audio.mjs`, `test-shell.mjs` |
| Camille AI workspace, canonical topic-question queue, answer/ask/repeat direction, scoped progress and voice integration | `app.js`, `modules/ai-questions.js`, `modules/partner.js`, existing question data | `test-camille-questions.mjs`, `test-partner.mjs`, `test-shell.mjs` |
| Question formation, reusable patterns, curated generation, filterable 3-style comparison, audio, practice & level history | `modules/question-formation-data.js`, `modules/question-formation.js` | `test-question-formation.mjs`, `test-shell.mjs` |
| Sentence generator, Quick Review and Sentence Recall, recordings | `modules/sentence-lab.js` | `test-dictionary.mjs`, shell tests, manual recording |
| Shared grammar Quick Guide | `modules/quick-guide.js` (read-only reference; stable-ID lesson/practice shortcuts dispatched by app.js; reuses Foundations verb data and app audio/dictionary) | `test-quick-guide.mjs`, shell and responsive tests |
| Core verbs, six tense table, forms, Foundations practice | `modules/foundations.js`, `modules/foundations-data.js` | `test-foundations.mjs` |
| Dictionary normalization, contextual lookup, double-click and Claude fallback | `modules/dictionary.js`, `data/dictionary.json` | `test-dictionary.mjs` |
| Shared Basics Academy, audio-first content, configurable batches, recall, role-play and local review | `modules/basics.js`, `modules/basics-data.js`, `modules/basics-expansion.js`, `modules/basics-question-styles.js`, generated `modules/basics-replies.js` | `test-basics.mjs`, `test-shell.mjs` |
| Exam Prep / TCF Canada Speaking Task 1, B1 fixed scope, bilingual themes, shared `data/reading.json` B1 introduction, private profile overlay, timed interview, self-ratings and session-only voice/text | `modules/exam-speaking-data.js`, `modules/exam-speaking.js` | `test-exam-speaking.mjs`, `test-shell.mjs`, responsive browser |
| Reading & Listening Lab, per-level passage playback, quiz, local recording and progress | `modules/reading.js`, `data/reading.json` | `test-reading.mjs`, `test-shell.mjs` |
| Today dashboard and conversation-first guided session, sequence, revision, listening, local recording, partner context | `modules/guided.js`, `app.js` | `test-guided.mjs`, `test-shell.mjs` |
| Level selection, readiness, six-skill evidence and level progress | `modules/level-path.js` | `test-level-path.mjs`, `test-shell.mjs` |
| Adaptive review and weak records | `modules/adaptive.js`, `modules/weak.js` | Level-path and shell checks |
| Dynamic speaking partner, turn history, correction prompts | `modules/partner.js` | `test-partner.mjs`, `test-handsfree.mjs` |
| Browser and host dictation, French locale selection and script safeguard, acoustic client | `modules/partner-voice.js`, `modules/partner.js`, `app.js` | `test-french-recognition.mjs`, `test-handsfree.mjs`, `test-pronunciation-client.mjs` |
| Learning studio and source workbook | `studio.js`, `saison-practice.html` (source rows + supplemental keyed solutions), `modules/workbook.js`, `data/a1plus_exercises.json` | `test-workbook.mjs`, shell checks, responsive smoke and manual playback |
| Offline/PWA | `sw.js`, `manifest.webmanifest`, `icons/` | Cache path validation; manual offline reload |
| Existing Cloudflare REST AI Worker | `backend/` | JS parse only; independent legacy deployment |
| Optional acoustic assessment endpoint | `optional-pronunciation-worker/` | `optional-pronunciation-worker/test-worker.mjs` |

Test files are under `tests/` unless otherwise specified. Render tests use a DOM stub. They do not verify actual browser layout, audio, browser recording or authenticated Claude.

## Source vs generated files

`index.html` is canonical. `parlons.html` is a backwards-compatible copy at its old URL. `Parlons_Claude_Artifact.html` embeds source JS, CSS, the dictionary, lesson data and workbook; it uses inline data instead of network fetches and has no service worker. It is a Claude candidate, not a published Artifact.

The Python builder regenerates both. It flattens a known ordered list of ES modules; it is not a general-purpose JavaScript bundler. If a feature adds imports, update that list and ensure no duplicate top-level names or unsupported imports/exports. The script deliberately fails if expected integration anchors change. `npm test` checks the generated bytes and the standalone render.

Current static hosting uses root-relative-to-file paths (e.g. `data/content.json`); preserve this project-site layout. Moving live files into a new `src/` folder would require a deployment and cache migration and is not needed for this maintenance change.

## V17.4 presentation layer

The shared shell renders direct Today, Exam Prep (since V17.14), Camille and Progress routes and two collapsible Learn/Practice groups. Legacy tab aliases still route to their original engines. Progress uses the existing progress, adaptive, weak and readiness views with a shared navigation row. The app's transient disclosure map retains open/closed controls across renders, not in the progress schema. Local Basics/Foundations/Sentence/Question/Vocabulary/Partner modules render guided-first entry points with reference and specialist modes accessible on demand. Workbook embed height is reported by its child document and accepted only from the matching iframe; standalone workbook behavior is preserved. The separate responsive smoke runner (`scripts/browser-responsive.mjs`) is invoked by GitHub Actions against a local static server; screenshots and layout metrics are uploaded under test-results/responsive.

### Cognate vocabulary
`modules/cognate-data.js` owns curated cognate records, approximate pronunciation hints and supporting example glosses. `enrichCognateVocabulary` runs at startup (including the generated Artifact), reuses existing typed or generic vocabulary IDs by normalized lemma and type, and appends missing entries with deterministic IDs. The original canonical vocabulary rows and dictionary English meanings/IPA remain unchanged. The Mastery view overlays curated meanings and forms for its cards; the cognate filter uses recommended difficulty, scopes practice, and does not add a main menu. Its audio sends the French word, not the English respelling. Existing dictionary lookup gains exact local glosses and false-friend usage notes.


### V17.6.5 homophones

`modules/homophone-data.js` contains reviewed groups with stable canonical vocabulary IDs, spelling-specific meanings, examples, group-level difficulty and approximate phonetic cues. Mastery renders a group-preserving search, cumulative scope and contextual listening cloze; it does not infer homophones from IPA or merge unrelated vocabulary progress. The module is included in the static cache and flattened Claude build. 

### V17.6.6 similar sounds

`modules/similar-sound-data.js` holds individually pronounced, curated French sound contrasts. The shared Mastery group renderer supports separate, mutually exclusive Homophones and Similar sounds filters, cumulative level scope, search that retains full groups, and contextual practice. The service worker and standalone build include the new module. No new network or AI dependency.

### V17.6.7 curriculum navigation

The Academy catalogue renders all four stable curriculum sections independent of the global study-level preference. `openLessonIndex` in app.js centralises lesson opening and resume, avoiding global level changes. Lesson activity is attributed using the active lesson's original level; Academy and all other module data stores retain their existing IDs. Other level-scoped views retain their top-level selector.

### V17.6.8 similar expressions

`modules/expression-data.js` is the curated phrase-intent map; Mastery extends the existing mutually exclusive group filter with expression-specific cards, meaning-based recall and exact listening. The canonical vocabulary IDs are reused, the existing favorite and skill storage are retained, and recall credits the matched alternative rather than the currently displayed member. Unlisted semantic alternatives are ungraded. New data is included in the service worker and standalone build.

### V17.6.9 Basics expression practice

`basics-data.js` derives its expression-group references from the same curated `EXPRESSION_GROUPS` module used in Vocabulary. Existing Basics entries are matched by normalized French spelling and kept unchanged. Only missing entries are appended. `basics.js` resolves the selected group to those canonical Basics rows, overlays curated meanings/usage, and reuses the existing audio, recall and progress machinery. The virtual group focus adds no new navigation route or external dependency.

### V17.7 curriculum integration

No separate textbook module was created. Lessons extend `academy-data.js`; Basics, Vocabulary and Reading flow through their existing data owners; Questions uses existing intent, conversation and formation modules; practice additions stay within Foundations, Sentence Lab and structured workbook JSON. `tests/test-curriculum-v177.mjs` uses a V17.6.9 inventory fixture to detect accidental changes to previously published data and progress identities.


## V17.13.7 Important Vocabulary

`modules/important-vocabulary.js` defines a curated typed display overlay keyed by existing canonical IDs. It does not replace source records, historical mastery, or CEFR assignment. Nine missing entries are appended to content, and 39 exact-form dictionary mappings are appended. The reference tab has independent type/search/page state; filtered practice creates a normal vocabulary batch with the curated display and shared existing IDs. No new progress schema.

## V17.8 vocabulary state

The global study level is not a vocabulary filter. The optional library filter is local to Vocabulary; checked attempts are credited to the word's canonical/recommended level rather than the currently selected course. The legacy dictionary and vocabulary IDs remain unchanged. The existing `parlons-v142` database retains `words`, `favorites`, `collections`, `custom`, `questions` and `font`; optional `vocabLab: {version: 1, self, session}` stores only metadata and canonical IDs. `words[id].lastAt` identifies the latest checked attempt; revision scheduling uses the latest available checked or self assessment, without merging their scores. Full progress file exports now include `vocabulary`; old files without that property leave browser vocabulary state intact. Import validates the vocabulary object before applying it. Recordings are object URLs for the current attempt only, revoked on retry/leave; they are never included in backups or sent to AI. The curated connection groups label their links; topic associations are not synonyms.

## V17.14 — Exam workspace

The shell navigation in app.js and index.html exposes Exam Prep as its own top-level route on desktop and mobile (no duplicate in Practice). The exam mode and self-rating progress panel is rendered in modules/exam-speaking.js; styles.css defines the adaptive workbench and scoped theme. No change to the exam engine or storage interfaces.

### V17.14.2: Most frequent follow-up questions

The B1 Exam Prep question bank declares EXAM_FREQUENT_IDS as a curated ordered subset of the 42 stable IDs. The default follow-up category filters by those IDs, preserving the same audio, card and rating actions as All questions. The list denotes practice priority, not measured examiner frequency. The Reading & Listening introduction quizzes at A1/A2/B1 have revised evidence keys, separate from past comprehension scores.

### V17.14.3: Introduction builder order

The standard builder uses EXAM_INTRO_ORDER to organize its six stable theme IDs in the approved B1 script sequence. Its model examples, draft preview and audio follow this order. EXAM_SPEAKING_TOPICS remains in its existing order for follow-up questions, timed interviews and imported private introductions. No new storage interfaces.

### V17.14.4: Introduction pronunciation and speech queue

The nine standard B1 introduction paragraphs in data/reading.json now carry optional pronunciation hints. Template hints and the mapping of six model sections to those paragraphs live in modules/exam-speaking-data.js. The introduction-only playback queue in modules/exam-speaking.js uses complete sentences and timed inter-sentence/paragraph gaps, with a separate timer from timed interviews. The shared app say callback prefers Canadian French enhanced voices when advertised for these utterances; competing audio/microphone use cancels pending introduction playback. Standard model hints are not applied to private imported content. No new progress or profile serialization fields.
