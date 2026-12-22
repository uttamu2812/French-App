# Parlons V17.9.0 — Saison workbook repair

Base: V17.8.0 (main, 90f6eabd28793aec7e34e78766e548809bd94792).

## Audit and repair

| Inventory | Before | After |
|---|---:|---:|
| Selected original Saison activities | 17 / 121 question rows | Unchanged |
| Supplemental modules / rows | 69 / 1,414 | Unchanged |
| Supplemental rows without a solution | 966 | 0 without model/guidance |
| Open-ended speaking prompts | 22 without samples | 22 sample responses, self-rated |
| Supplemental multiple-choice questions without keys | 138 | 0 |
| Repeated supplemental reading sections | 5 / 25 rows | Retained, hidden from default browse and excluded from unique total |
| Distinct visible exercise inventory | 1,510 | 1,510 |

The 944 missing expected/model answers include translation models, conjugation forms, comparison, negation, sentence assembly and reading answers derived from the supplied passages. The 22 open prompts now have examples and self-review rather than a fixed correct answer. 25 of the 966 rows are preserved duplicate rows. Additional overlays repair malformed word banks, missing choices, copied responses in prompts and ambiguous tense/gender context. The legacy source arrays are byte-equivalent after canonical JSON serialization; all original question IDs and both localStorage keys are unchanged.

## Behavior

- The original listening solutions and every keyed supplemental solution previously used native confirmation dialogs; these may be blocked in embedded hosts. All rows now use inline reveal, with no browser modal. Reveal and audio remain hidden until check success or explicit reveal. Explicitly revealed attempts are not marked correct; Retry starts a new attempt.
- Blank answers are not graded; repeated checks of unchanged submissions do not generate repeated evidence. Model alternatives are not automatically classified as wrong. Self-rated revision is distinct from checked performance.
- Normal/slow audio available for prompts, listening passages and exposed solutions, using Canadian French when available. English prompt audio uses English; fallback voice availability depends on browser. Simple cloze tasks include a completed sentence and reference playback.
- Combined progress JSON export includes both maps; import accepts previous original-only format and merges matching entries. Earlier duplicate sections and their progress remain accessible via a toggle.
- The static site caches the extracted runtime; identical runtime is embedded in the standalone HTML. Parent-side Weak Areas integration keeps origin and frame-source checks (including local file opaque origins).
- No changes to lesson data, vocabulary data, Claude-only Tutor or other module progress stores.

## Validation

- `npm run build` / `npm test`: automated source syntax, deterministic build, cache paths, old content inventory, lesson/learning-module regressions, workbook model completeness and option integrity.
- `tests/test-workbook.mjs`: dependency-free DOM and speech mocks verify source hash, 966 new solutions, 22 speaking models, all 1,535 source rows keyed, no native confirm, hidden answer, unanswered check, reveal/hide/reload, retry, repeated-check suppression, normal/slow voice requests, reading sample and self-review, old duplicate progress, import and embedded runtime.
- Responsive browser scenarios added for workbook answer visibility, normal/slow controls, translation checking, reading solution, speaking sample and horizontal overflow at six widths. **Not executed successfully locally:** Chromium executable is missing from the execution environment. CI or a device with Playwright Chromium must run them.
- Live microphone/browser voice quality, actual Claude Artifact embedding and GitHub Pages deployment have not been tested in this environment.

## Remaining limits

This is a repair of the existing partial workbook transcription and supplemental practice, not an audit of every page of the publisher PDF. Suggested answers are independently authored learning models, not an official publisher answer key. Alternative translations and open spoken responses are self-rated; no claim of acoustic pronunciation scoring is made. Existing source rows have not been exhaustively proofread against the original PDF. No publisher media was downloaded or redistributed.

