# Parlons V17.10.0 — Unified Camille AI

## Scope

Prepared from the V17.9.0 workbook repair (based on V17.8.0 main, 90f6eabd28793aec7e34e78766e548809bd94792). V17.9 workbook fixes are included. The current learning release and PWA cache are updated; both generated HTML outputs use the same source modules.

| Inventory | Result |
|---|---:|
| Original lesson records | 78 retained |
| Canonical question intents | 169 unchanged |
| Topics | 16 |
| Styles per intent | 3 |
| Practice question forms | 507 exact existing forms |
| New duplicate question records | 0 |
| Level-scoped practice directions | Answer, ask, repeat |

## Behavior

- A single Camille AI navigation workspace exposes Learn, Conversation, Topic Questions and Pronunciation. Existing tutor and speaking engines remain underneath so prior scenarios, voice controls, guided sessions and legacy routes continue to work. Weak Areas remain available through existing coaching/revision paths.
- Topic Questions selects the complete bank or one topic and one style or all styles. The selected global study level governs Claude feedback and separate progress, not the available bank size. All three styles are practised in distinct passes; opening questions are local canonical content. No AI-generated replacement queue.
- Answer direction plays a French question; ask direction starts from its English intent and hides the French model until reveal or an attempt. Natural valid alternatives are accepted by the model according to its prompt, rather than requiring exact style wording. Feedback may be uncertain when recognition is unclear.
- Hands-free moves to the next item after accepted feedback audio. Corrections, uncertain answers and coaching pause the sequence. Retry, skip and explicit next preserve queue order; rate-limit failures retain the current attempt.
- Pronunciation uses repeat-and-compare, normal/slow reference speech and original microphone recording playback, pausing before proceeding. Transcript matching is not acoustic pronunciation assessment. The previous optional external pronunciation assessment remains disabled by default and requires separate opt-in configuration.
- Local attempt summaries record canonical intent/style, level, direction, last status, attempts, source, assisted flag and timestamp. Resume cursors are scoped to topic/style/level/direction; skipping does not count as an attempt. Progress backups validate and retain only known fields, do not store voice clips or free-text responses, and accept previous backup formats. Explicit transcript export is still available separately.
- No existing lesson, question bank, workbook or historical progress keys removed. No provider introduced in place of Claude.

## Validation

- `npm run build`: generates the legacy and standalone HTML; deterministic build and source validation included in `npm test`.
- `tests/test-camille-questions.mjs`: verifies all 507 exact canonical forms, uniqueness, 16 topics, per-style counts, prompt target consistency, level/direction isolation, resume, validated backup, hidden ask model, local opening and skip, hands-free next and correction pause, retry after AI failure and local-recording comparison using mocks.
- Existing partner, hands-free, pronunciation client, question, guided learning, vocabulary, workbook, progress and content inventory regressions are retained. Shell tests cover all 78 lessons and 64 level/module navigation combinations, shared workspace modes and question progress.
- Responsive scenarios for Camille modes, full and filtered queues and direction controls added to the six-width Playwright script. **Not executed successfully:** Playwright Chromium executable unavailable locally.
- Live Claude, microphone capture, browser voice and deployed GitHub Pages/Artifact behavior were not verified. These require a compatible real browser/Claude host and available Claude allowance. A validated mock flow is not proof of live audio or model accuracy.

## Remaining limits

Question feedback is AI guidance, not an official CEFR or TEF/TCF score. Typed and speech-recognized text can be practised; actual acoustic pronunciation feedback requires the separate optional configured service. Canadian French synthesis depends on installed/available voices. The existing workbook is a partial transcription and supplemental practice, not an official answer key. See the V17.9 report for its audit scope.

### PR #30 CI follow-up

The initial GitHub Actions automated test job passed. The first responsive-browser run checked 330 views and reported six failures (one per viewport) because a new unscoped Topic Questions locator matched both the main mode control and the contextual coach shortcut. The test now scopes every mode click to the Camille mode bar and replaces an obsolete legacy partner-navigation selector. These are test-only corrections; the learning runtime and data are unchanged. The next CI run must validate the previously skipped Camille scenarios. The initial Cloudflare Workers build check failed; GitHub did not expose its underlying build error. No Worker configuration or deployment changes were made.
