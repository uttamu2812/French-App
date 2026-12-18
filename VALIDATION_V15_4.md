# Parlons V15.4 — Level Mastery validation

Built incrementally on the V15.3 source, retaining the original standalone and static-host formats. This release uses a selected study level, not a claimed official language proficiency.

## Delivered functionality

- One persisted A0/A1/A2/B1 selector, grouped desktop Practice Lab / AI Coaching navigation and mobile level bar.
- Level-selected lessons, vocabulary, sentence practice, Quick Review and recall batches, Question Mastery, adaptive revision, pronunciation examples, AI tutor and speaking partner. Explicit browsing overrides remain available. Shared sound chart / original A1 workbook are still accessible.
- The full Foundations reference (68 verbs, six tenses, nine subjects, contextual examples, individual and batch audio) stays accessible. New, cumulative and all-content practice filter target difficulty. Classification is an instructional heuristic, not an official curriculum alignment.
- Today dashboard with a 30-minute recommended sequence, per-level lesson resume, due practice and weak targets. Actions are counted, not estimated time.
- Separate level-specific coverage and latest checked accuracy for six skills, readiness history and JSON export/restore. Earlier unlabelled results remain in existing views; known-card totals are based on their actual lesson. Existing data keys retained. Earlier progress is not reset.
- 24-task readiness check per level, four per skill, interleaved; thresholds 3/4 per skill and all four graded. Model recall is strict (alternative valid wording may be rejected). Skip does not count as success. An early exit does not save a completed assessment result; already checked targets remain evidence. Speaking checks are recognized text only, not acoustic measurement.
- Weak areas and selected level included in Camille's coaching prompt. Real voice recording/replay retained as before when supported. New microphone check and browser-permission/start-error fallback to Claude host dictation; host is transcript only. Optional previously supplied Azure service stays off unless explicitly enabled.
- 13 new contextual dictionary entries, 12 new searchable vocabulary entries, including inflected forms. No earlier dictionary definition changed.

## Automated tests run

| Test | Outcome |
|---|---|
| Embedded standalone startup and 56 level/module render combinations in a DOM stub | PASS |
| Four level readiness banks (24 tasks each, four per skill), pass threshold, skipped tasks, latest-target progress, level separation, exclusion of self-rated/AI evidence | PASS |
| Browser permission denial -> Claude host transcript-only fallback (mock) | PASS |
| Original dictionary lesson token checks | 4,802/4,802 recognized |
| Smart Sentence Generator word coverage | 32,256 combinations, 1,645 distinct spellings, no unmapped words in test |
| New readiness reading/grammar passages and sampled tasks | No unmapped tokens in sampled test |
| Dictionary gesture regression (mock) | PASS |
| Foundations 35 grammatical assertions; 14,688 generated cases, 2,029 distinct French tokens, 221 prompts; audio, batch, rules, recall, persistence | PASS |
| Partner 12 scenarios, structured responses, retry, transcript flows, weak areas and failure handling (mock) | PASS |
| Hands-free 3-turn loop, recorded blobs, sequencing, cancellation, failures and permission handling (mock) | PASS |
| Optional pronunciation WAV and structured result parsing (mock) | PASS |
| V15.3 -> V15.4 data comparison | Original content except appended vocabulary identical; all 9,830 dictionary entries unchanged; 78 lessons intact |
| JS parse and archive integrity | PASS |

Lesson inventory: A0 10; A1 47; A2 12; B1 9. Total: 78. Vocabulary: 4,151. Dictionary: 9,843 entries.

## Known limitations and manual checks

- **No live browser visual or microphone validation**: Chromium launcher present but its actual browser executable was absent. The DOM stub checks startup and generated views, not actual desktop/tablet/mobile layout, selection behavior, spoken audio or real browser API support. Responsive styling was implemented but must be visually checked on the target browser. Live Claude bridge and Azure are not available in the test environment.
- Browser/host microphone permissions, host embedding policy, availability of Claude dictation and device voice quality cannot be overridden by app code. Host fallback cannot record audio; depending on Claude's dictation events, automatic silence detection may require manual stop. The new diagnostic helps identify a block, but is not a guaranteed permission fix.
- Canadian French TTS requests fr-CA and uses an available Canadian voice first; otherwise a French voice may be used. Speech-to-text is not a phonetic pronunciation score. Optional acoustic assessment previously required a separately configured service and may have usage costs.
- Existing level, vocabulary and topic overrides can still show material outside the study level; objective evidence is recorded at the actual target level where known. Some old module-wide statistics remain clearly labelled as all-time. Existing legacy backups and new level progress export are separate; recordings are not included in progress JSON.
- Dynamic Claude vocabulary cannot be exhaustively mapped offline. The audit is finite, and covers the named lesson corpus, generator combinations and newly added readiness content in the automated tests rather than all potential French.
- Existing local data will persist if the user deploys to the same origin and browser profile, subject to browser storage settings. Export both existing and new backups before replacing files.
- The local readiness threshold is a recommendation for studying the next level and not an official CEFR certification. A0 is the app's pre-A1 stage.

## Recommended live acceptance test

Deploy the extracted root to GitHub Pages (or use the standalone Claude Artifact for AI). Switch A0/A1/A2/B1; verify the desktop/mobile selector and Practice Lab. Pick a Foundations drill, check it, switch levels and return. Choose the daily Quick Review batch and check its recall controls. Complete a readiness check and export its progress. Inside Claude, run Microphone check, allow permissions, try hands-free and manual Host mic, and replay an original recording when browser capture succeeds. A transcript-only fallback must be clearly stated.
