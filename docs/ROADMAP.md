# Suggested next improvements

V16.0 delivers the initial guided conversation-first workflow. These remaining items are candidate tasks, not completed features. Discuss scope before implementing. Keep the current A0–B1 learning path, 78 lessons and local/offline capabilities intact.

| Priority | Opportunity | Acceptance criteria |
|---|---|---|
| P0 | Real-browser regression checks | Verify desktop/tablet/mobile navigation, dictionary double-click, offline reload and same-origin progress. Record browser/device and tested version. |
| P0 | Microphone/Claude reliability | Test permission denied/granted, host fallback, audio sequence, recording playback and manual recovery inside supported real hosts. Clearly distinguish transcript and actual recording. |
| P1 | Dictionary accuracy and coverage | Audit newly added lesson/phrase/example tokens, inflected forms and contextual meanings; report gaps rather than claiming universal French coverage. |
| P1 | Adaptive review | Improve retrieval based on missed targets and actual skill evidence; verify level isolation, cumulative revision and non-destructive progress migrations. |
| P1 | Unified backup UX | Consider one versioned export/import manifest for all supported local progress, preserving old imports and opt-in separation of private recordings. |
| P2 | Incremental source modularization | Move isolated core concerns out of `app.js` only with regression coverage; preserve existing public URLs, stable data IDs, and offline cache behavior. |
| P2 | More beginner-friendly speech practice | Add curated Canadian workplace/everyday micro-conversations per level, gradual response length and immediate actionable correction; no unsupported acoustic claims. |

For each approved change create a focused issue/branch, define tests and documented acceptance criteria, then update the changelog and validation report. Prefer small releases over adding duplicate menus.

Next conversation-first increments: expand varied listening passages and connected Canadian speech; add structured shadowing and target contrast drills; expand beginner micro-conversations and A2/B1 workplace coverage; refine alternative valid recall answers and richer adaptive mastery evidence. Keep the V16.0 guided session and all independent tools available.
