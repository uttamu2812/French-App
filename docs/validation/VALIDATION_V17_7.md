# V17.7.0 — Curriculum Enhancement validation

Base: V17.6.9 (`main` at be26dca1ab3f509dc9fb6eb66ee5227c768410d9). This release is an additive curriculum update. See [the topic coverage audit](../coverage/CURRICULUM_V17_7.md).

## Automated and data checks

- Rebuild both HTML entry points/standalone Claude Artifact using `npm run build`; cache version advanced so an installed PWA can update normally.
- `npm test`: artifact reproducibility, JavaScript syntax, offline cache paths and all module regression tests, including new `test-curriculum-v177.mjs`.
- SHA-256 inventory checks against V17.6.9: 78 lesson records; prior Basics rows; prior vocabulary IDs (including dynamically generated cognates); prior dictionary entries; original foundation row positions; prior question intent and answer sets; previous reading passages; prior workbook exercises; original generator actions; prior partner scenario IDs; Quick Review indices. No saved progress key changes.
- 33 expanded academy guides, all 78 lessons × five stages, and 64 level/module shell renders in standalone DOM simulation. Existing answer concealment, practice, review, progress import/export, Weak Areas, and level isolation tests retained.
- Basics 1,422 shared entries, all existing IDs; 20 ordinal items; original 0–100 collection preserved. Vocabulary 65 new canonical rows, 365 new offline exact entries (116 word/entry mappings and 249 contextual glosses; 10,985 canonical dictionary entries total). 
- Targeted new-addition test covers 1,134 French token occurrences; supplementary audit of model sentences, generated questions and new learning data checks 17,893 token occurrences, with the only two non-French matches being the existing English answer labels “No” and “feminine”. No unmapped French tokens in this audited sample. No claim of exhaustive coverage of arbitrary natural language or future AI output.
- Reading 52 passages and 117 comprehension questions; 169 question intents, 507 comparable styles, 676 level forms; question generator 150,384 supported parameter cases and 38,336 unique French questions checked; 25 new supplemental exercises. 
- Audio tests verify lesson/word queue callbacks and cancellation, listening gates, local recording mocks, and actual normal/slow contrast dispatch to the `fr-CA` browser voice request. Actual microphone permissions, live playback quality and dynamic Claude responses require the user's browser and configured provider.

## Responsive validation

The existing Playwright program checks width 320, 390, 430, 768, 1024 and 1440 (including navigation, overflow, and screenshots). Three new checks cover ordinal Basics, original reading selection and contrast playback controls. Local launch was attempted with `CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/browser-responsive.mjs`: the wrapper exists but its binary `/usr/lib/chromium/chromium` is missing (exit 127). Consequently **actual browser viewport results and screenshots are pending**. The PR workflow installs Chromium and runs these checks; it should pass before merging.

Publisher content: no book PDF, images, original third-party exercises, or publisher audio added. Synthetic sound audio and device French voice behavior are unchanged. No new main navigation.
