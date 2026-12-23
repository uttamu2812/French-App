# V17.12.2 — Question Bank auto paging and Resume

## Scope
- The current-page queue is now an optional mode; default bulk playback continues across every remaining filtered page, from the currently displayed page, in the existing ordered dialogue or question-style sequence. Both normal and slow playback support it. Individual and scene controls remain scoped to their own items. Daily Shadow is separate.
- Explicit Pause/Stop and interruptions preserve the next unconfirmed line, repetition and selection, one saved session per study level. Resume restores its topic/search/review filter, wording/repeat/speed/pause and page. Completed sessions clear their cursor. Changed review selections with removed remaining items require starting a fresh session; mismatched IDs are not silently skipped.
- User-visible page and active line are updated on each new utterance. During a pause between lines the saved cursor advances only once, and stop/late callbacks do not inflate heard progress. Existing continuous Q&A and voice/background/wake-lock settings are retained. Physical locked-screen behavior remains dependent on browser/OS.

## Validation
- `npm run build` regenerates both HTML derivatives. `npm test` includes current-page legacy behavior and a deterministic two-page replay of 27 dialogue intents / 324 lines with two repetitions and all three question styles, question and reply audio order, pause/stop/resume in a partially completed question, reload without autoplay, page progression and scope, level isolation, empty search recovery, error retry, background tab continuation, normal/slow and current-page modes, and exact-once per-session heard counts. Tests use mocked browser speech; no acoustic validity is inferred.
- Responsive CI scenarios verify new controls, status, normal/slow voices and exact resume of a reply in browser DOM with mock speech. Local Chromium launch remains unavailable (missing executable). Live browser CI must run, and actual speech or device-lock behavior remains unverified.
- No curriculum or learning progress schema changes; all 78 lessons and 500 question intents remain. The new local checkpoint is separate from backup/mastery data.
