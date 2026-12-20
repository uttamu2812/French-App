# V17.3 — Unified Learning Experience validation

## Scope
Built on V17.2, with the original V17.2 full-width lesson design preserved. Consolidated the application shell, desktop and mobile categories, Today dashboard, contextual coach and centralized settings; compact vocabulary entries, Quick Review default, and grouped question modes. No canonical JSON, lesson data, workbook, dictionary, Worker, or local progress schema changes. Existing generated HTML rebuilt and cache label bumped.

## Automated validation — passed
- `npm run build` and `npm test` completed successfully: standalone HTML matches the canonical source, JavaScript parses, cache paths exist and all module regressions pass.
- All 16 legacy/active screen routes at A0, A1, A2 and B1 render in the embedded-artifact DOM stub (64 screen renders); all 78 lessons × five stages preserve bilingual examples, assessment and resume.
- Added DOM-stub checks: 14 unique desktop destinations; partner and weak routes highlight their parent menu; scoped mobile Practice and Learn menus; settings and overlay mutual exclusion and close-on-navigation; single audio-rate/text-size controls; vocabulary expandable details, audio and collection actions; daily question mode grouping, unchanged three-style bank.
- Existing regression suite continues checking 160 question intents, 480 style examples, 640 level models, 44 reading passages, 347 shared Basics entries, dictionary mapping, Foundations, guided sessions, weak-area evidence, local backup/restore, and voice/Claude/Worker mocks.

## Manual checks still required before claiming visual certification
The local headless Chromium executable was unavailable (missing browser binary). The separate cloud browser could not reach the local HTTP preview. Thus no actual V17.3 screenshots or desktop/tablet/mobile visual verification are claimed. Review at 1440×900, 900×900 and 390×844 (also dark theme), including sidebar collapse, mobile category menus, settings/coach dismissal, lesson grids, long bilingual words and six-tense scroll. Check installed fr-CA playback, real mic permission/record/replay and authenticated Claude in the supported host. The existing audio/recording/conversation tests simulate browser/host APIs.

## Data and limits
No learning data deleted or reclassified, no new progress keys. Local progress remains origin-specific and the separate module exports remain separate. Existing session-only recording retention remains unchanged. The former coach-open key is left intact but no longer read; on-demand coach starts closed. V17.3 has no new acoustic scoring, new lesson expansion, or unified backup schema. Guided activity times unchanged (30 minutes suggested, not elapsed measurement or CEFR evidence). CSS responsive behavior is implemented but requires visual confirmation.
