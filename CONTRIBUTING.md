# Maintaining Parlons

## Workflow for every improvement

1. Start from the latest `main`. Create a focused branch, e.g. `feature/verb-review` or `fix/dictionary-lookup`. Read [AGENTS.md](AGENTS.md).
2. Locate the canonical module in [Architecture](docs/ARCHITECTURE.md). Verify the existing behavior before changing it; avoid adding a duplicate screen when an existing feature can be extended.
3. Implement the smallest coherent change and add tests. Keep stable IDs, localStorage keys and recording storage compatible. If adding French content, verify meanings of new tokens, context, pronunciation guidance and examples; include them in dictionary/vocabulary where appropriate.
4. For a functional release, update the version in `index.html` (title and displayed version), `package.json`, `sw.js` cache name and the README current release summary. New offline assets must appear in the cache list. Update the explicit module list in `scripts/build_artifact.py` if adding a new imported module.
5. Run `npm run build` to regenerate `parlons.html` and the single-file Claude artifact. Do not manually patch generated copies or omit them from the release.
6. Run `npm test` (Node.js 22+ and Python 3; no dependency installation). The build freshness check must pass. For dictionary review run `npm run audit:foundations`; it creates an in-memory proposal and prints misses. Do not use its `--write` option without reviewing the new glosses.
7. Test the actual static site and the standalone Artifact in a supported browser. Check mobile/desktop, level navigation, exercise submission, audio controls, permissions, recording/replay, offline reload, and retained existing progress. Live Claude/Worker testing needs genuine compatible access; record unavailable checks honestly.
8. Update [CHANGELOG.md](CHANGELOG.md) and add a report `docs/validation/VALIDATION_Vx_y.md` stating exactly what passed, what remains unverified, and content coverage. Keep earlier reports as historical snapshots.
9. Open a pull request with scope, test results and deployment implications; review against [AGENTS.md](AGENTS.md). Merge only when ready. Use a Git tag/release for future versions so the repository does not need multiple complete source folders.

## Commands

| Command | Purpose |
|---|---|
| `python3 -m http.server 8000` | Local static website |
| `npm run build` | Regenerate both HTML derivatives |
| `npm run check:build` | Confirm derivatives are current, without modifying files |
| `npm test` | All checked-in automated tests and integrity checks |
| `node tests/test-level-path.mjs` | Run an individual test |
| `npm run audit:foundations` | Review Foundations dictionary token coverage proposal |

## Release privacy and maintenance

Never put private tokens, API keys, local progress exports, personal recordings or real learner transcripts in source control. Workers use their own secure configuration, not the static site. Verify the deployment target separately; merging a change may automatically trigger existing Pages integrations. See [Deployment](docs/DEPLOYMENT.md).
