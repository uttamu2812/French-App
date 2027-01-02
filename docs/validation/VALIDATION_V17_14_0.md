# V17.14.0 — Independent Exam Prep workspace

## Scope
- Exam Prep is directly accessible on desktop and mobile, and has been removed from the Practice submenu. Existing `tab:exam` links and fixed B1 scope remain.
- Original teal/neutral desktop and mobile presentation; the exam mode/progress panel is a sticky secondary panel on wide screens and a compact stacked panel on smaller screens. Its progress indicator is the existing self-rated count, not a TCF score.
- No new curriculum, exam question IDs, data schema, storage keys, recordings, API services, or exam skills. The six introduction sections, 42 follow-ups, private profile, normal/slow audio, answer reveal, transcript controls, self-ratings, and two-minute mock remain.

## Validation
- `npm run build` regenerated the static alias and standalone Claude artifact.
- `npm test` passed all existing syntax, generated-source, cache-path, inventory, curriculum, module and mock DOM tests, including navigation for all 17 routes across A0–B1 and all 78 lessons × 5 stages.
- Added targeted shell assertions for the separate desktop route, absence from the Practice menu, selected state and genuine progress bar; updated the responsive Chromium script to navigate directly to Exam Prep on mobile and desktop and verify its three modes and progress bar.
- After the final markup correction, the shell and Exam Speaking targeted suites were rerun successfully.
- Local Chromium could not launch because its executable is absent in this environment. The existing responsive CI job should run on six viewport sizes using real Chromium. Visual/device verification, actual audio/microphone, offline reload and live Claude were not performed here. Tests of voice, profile and storage use mocks; no Worker was deployed.
