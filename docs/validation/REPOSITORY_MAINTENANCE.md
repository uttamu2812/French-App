# Repository organization — 18 December 2026

Baseline: V15.4, GitHub main commit `12c597be4eb8ca9f9d60bf5f5964b4b50d7df99d`.

## Results

- All 32 retained pre-existing non-documentation/test files have unchanged Git blob hashes, including both Workers, all runtime modules, all data, both HTML derivatives, PWA files and icons. Previous README is preserved in the archive.
- `npm run build` reproduced the original standalone and legacy HTML byte-for-byte; build freshness check passed.
- `npm test` passed JS syntax checks, cache path and content inventory checks, seven feature test suites and the optional pronunciation Worker mock test.
- Existing dictionary audit: 4,802 lesson token occurrences mapped; all spellings checked across 32,256 generated combinations mapped. Foundations mock tests covered 14,688 generated cases and 221 prompts.
- All 56 level/view combinations rendered in the DOM stub; level readiness suite exercised 96 tasks. Hands-free and partner tests exercised simulated microphone/recognition/recording events, cancellation and error handling.
- Historical coverage, validation and reference files retain their original contents. Relocated tests and audit script have only path adjustments.

These are local automated regression checks, not a fresh audit of every French word, real-browser accessibility inspection, live Claude test, real microphone test or external acoustic assessment. No production deployment settings, Worker settings or learning storage were changed.

For future updates, run `npm run build` and `npm test` before committing. Follow the manual checks in [CONTRIBUTING](../../CONTRIBUTING.md).
