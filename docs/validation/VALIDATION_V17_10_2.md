# V17.10.2 — French recognition safeguards

## Scope
The native browser recognizer previously requested Canadian French; the Claude host fallback requested French but may recognize a different language. Script checks now reject non-Latin speech transcripts before Camille sends them to Claude or grades them. The shared exercise microphone also rejects these transcripts before invoking its answer callbacks.

- Canadian French (fr-CA) remains default; French (France) is an alternate browser recognition locale. Claude host requests generic French; its capability may use separate host language settings.
- Browser-only mode prevents automatic host fallback (and disables explicit Host mic while selected). Changing the recognizer pauses the active microphone.
- Wrong-script voice results clear the draft, pause hands-free and do not count as attempts. Actual browser audio, when available, can still be replayed; the rejected text is not recorded in conversation history. Manually entered non-Latin replies are also blocked from submission.
- No content, progress schema, lesson IDs or canonical question IDs changed. The guard checks script, not language or acoustic correctness. Latin-script errors remain possible; no speech is translated to produce a fabricated French transcript. Settings are session-local.

## Automated checks
- `test-french-recognition.mjs`: native recognition locale and result metadata, browser-only mode and fallback behavior, Bengali/Devanagari/mixed-script rejection, valid accented French and English help strings, manual host and hands-free rejects, preserved recording, unchanged question progress/activity/Weak Areas, and valid reply resuming automatic question advancement.
- Responsive browser test scenario checks both French selector options and the rejected submission retaining question 1 of 10 with no model call; accepted French continues to question 2.
- Full repository regression and artifact build checks recorded below.

## Limitations
Mocks do not verify actual speech recognition accuracy, pronunciation, device permissions, or live Claude host dictation. The browser may still incorrectly recognize Latin-script speech or fail to support a locale. The application refuses unrelated scripts instead of treating recognition errors as learner mistakes.

## Results
- `npm run build` and `npm test`: passed, including all 78 lessons and existing progress/backup checks.
- Local responsive browser attempt: blocked by missing Playwright Chromium executable. The regression scenario is included for GitHub Actions.
