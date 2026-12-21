# V17.6.9 — Basics expression practice

## Change scope
- New Basics shortcut and Common phrases → Similar expressions focus referencing the existing 34 Vocabulary groups (120 phrases), no study-level restriction or new main route.
- 59 existing Basics rows referenced without mutation; 61 added. Inventory: 1,352; all 1,291 prior rows were compared by ID, full object and order against V17.6.8 and are identical.
- Group picker and full compact reference list show English, curated usage and normal/slow reference audio. Group playback, existing listening check, speaking recall, local voice comparison, confidence and due review reuse the normal Basics engine.
- Optional saved expressionFocus group ID; existing items and prior backup migration preserved. Vocabulary progress is separate as before.

## Passed
- `npm run build` and complete `npm test`: all checks passed, including generated static and standalone freshness, 78 lessons and 64 level/module DOM-stub renders.
- Basics targeted checks: every one of 120 phrases uses the same curated data and a unique Basics ID; each normal/slow audio handler dispatched the exact curated phrase; six-member farewell group queue advanced correctly; French hidden before recall/listening; listening distractors exclude same group; local recording mock, self-rate, shared ID progress, English toggle and backup/group resume verified.
- All 7,188 audited French token occurrences across Basics entries, examples and conjugations resolve in the offline dictionary (plus 1,337 question-style token occurrences).
- Prior Everyday replies, original Basics, vocabulary filters, other level-aware learning functions, and Worker mocks remain green.

## Verification limits
- Existing desktop/mobile Chromium smoke script extended to check all group controls, full-group display and hidden recall answer across its six viewport sizes. Not executed locally: the system Chromium launcher exists but its executable /usr/lib/chromium/chromium is absent. CI browser validation remains pending until published.
- Speech playback and recordings tested via mocks; live Canadian French voice, microphone permissions, device playback, and Claude host integration not tested in this environment.
- No GitHub publication or merge performed by this local build.
