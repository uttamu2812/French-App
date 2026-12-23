# V17.11.0 — Everyday Q&A and continuous listening

## Inventory and preservation

- The supplied transcript contained 398 English-caption question/reply exchanges. All 398 source indices are retained across 396 distinct French model pairs. Two duplicate French exchanges are represented once each. The French is a learning translation, not an original French transcript or the publisher's original audio. Illustrative personal/contact details use generic sample values, and a small number of inconsistent replies were corrected for the intent. Near-duplicate intents may remain where meaning or context differs.
- 389 distinct mapped intents in the supplied set: 58 reused existing intents, 331 new. Whole bank: 500 canonical intents, 1,500 canonical question style forms, 16 existing topics; all 78 lessons, workbook records, original question wording, models and progress IDs retained. New questions use the inversion reference for A2 and B1 where there is not a distinct advanced wording; their concise model replies are shared across levels.
- 92 newly appended vocabulary records (existing cognate/runtime identity preserved), 1,616 new exact dictionary keys (words, conjugated forms and phrases), 45 new Basics question/reply prompts and 27 new Quick Review sample replies. No existing dictionary values overwritten. The resolver matched all 7,269 French token occurrences in the source-derived questions and replies; matches do not prove every possible sense or pronunciation is correct.
- Existing level-scoped listening history records completed pairs only; passive listening does not certify recall or speaking. Existing progress keys remain unchanged.

## Validation

- `npm run build` regenerated the standalone Claude Artifact and static entry point.
- `npm test` checks all module syntax, offline asset paths, existing lesson/dictionary inventories, old progress IDs, question formation, canonical queue, Basics, vocabulary, workbook, 64 level/module renders and all 78 lesson layouts in the embedded artifact DOM stub.
- New test checks all 398 source indices, distinct pair IDs, source alternatives, 3 question styles, dictionary token resolution, vocabulary/Basics/Quick Review inventory, exact Q→A order for repeat 2 and 3, automatic advance, pause/resume, cancellation including stale callbacks, slow speed, topic/English controls, error recovery and progress isolation.
- Added real Chromium responsive scenario at 320, 390, 430, 768, 1024 and 1440 px. Local Chromium launch failed because the executable binary is missing; visual/mobile verification remains pending browser CI. Speech synthesis and Claude were mocked, not live-tested. Browser fr-CA voice availability depends on device; playback pauses when the page is hidden and no background/lock-screen audio is guaranteed.
- The original source HTML and private contact details are not committed. No AI provider, API token, or backend was changed.
