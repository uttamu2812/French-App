# V17.2 — Focused Lessons

## Scope and layout
- Full-width lesson catalogue and lesson workspace, with a compact primary navigation. The on-demand roadmap is a native closed-by-default details control; all lessons remain accessible in course order with current lesson indicated. The outer application main remains the only main landmark; lesson stages are normal-flow navigation rather than a nav element inheriting the app's fixed-bottom rule.
- Camille stays available via the header and related links, initially closed only in Lessons and floating above rather than reserving a column. The other screens' coach behavior is unchanged.
- Responsive compact catalog columns, rule/exception grids, full-width scrollable comparison tables, bilingual model rows/cards with both model audio controls, flexible practice options, and collapsed related links. Course content leads the catalog, while the placement check remains accessible below it.
- Source content JSON, Academy curriculum data, dictionary, stable lesson IDs, exercises and all progress schemas unchanged. All five stages and 24 expanded guides remain.

## Automated validation
- npm run build and npm test passed. Generated both HTML derivatives and bumped service worker cache.
- All 78 lesson guides retain the expected rule, exception, bilingual model and both per-model audio-control counts. Roadmap, navigation landmark, current lesson, existing Camille shortcuts, assessment, backup and resume tested.
- Standalone DOM smoke renders 64 level/module views and 390 lesson-stage combinations; confirms lesson-only layout class, collapsed/open coach action and retained global level control (Basics remains independent). Existing full regression suite passes.
- The CSS uses flexible columns and a mobile breakpoint with wrap and scroll-safe tables. No quantitative viewport measurements or pixel screenshots are asserted: the local Chromium launcher has no installed browser executable. Real browser visual checks at desktop, tablet and mobile widths remain pending, as do actual audio and Claude interaction checks.
