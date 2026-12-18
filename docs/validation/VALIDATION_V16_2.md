# Parlons V16.2 — Reading & Listening validation

**Base:** V16.0 Claude-only, not the parked V16.1 multi-AI release.

## Content and preservation

| Level | Passages |
| --- | ---: |
| A0 | 10 |
| A1 | 15 |
| A2 | 10 |
| B1 | 5 |
| Total | 40 |

316 bilingual text groups, 85 comprehension questions, all 22 topic themes from Speaking.docx plus the message samples. The supplied French shopping sentence “J'achète toujours une liste” was corrected to “Je fais toujours une liste”; travel tenses and a few awkward expressions were adjusted for consistency and learning. The health example uses general healthy habits without rigid food restrictions. The B1 autobiographical example is fictionalized (name and identifiable details not included); a private local text editor enables the learner to paste their actual introduction, play it and optionally save it on their device. User-entered text is not automatically sent to Claude, and is included in explicitly exported reading progress.

The original 78 lesson objects and 4,151 vocabulary objects are unchanged. Existing 9,843 dictionary keys/values are unchanged. Added 266 contextual entries (forms, base lemmas and phrase glosses) and 115 vocabulary entries. Total inventory: 10,109 dictionary keys and 4,266 vocabulary entries.

## Automated checks

- Reproducible HTML build, JS syntax, cached assets and inventory checks.
- New reading tests: 40 passages, 85 questions, all 2,827 French token occurrences in passage titles and texts resolve using exact forms or transparent elision/component resolution (no misses or accent-variant fallbacks). This is a lexical lookup test, not proof that every existing dictionary gloss fits every possible context.
- Level filtering, full sequential audio with normal/slow rate, individual line audio, stopping/cancelling obsolete callbacks, English toggle and concealed listening text, completed playback gate, answer feedback and separate reading/listening evidence, local record/replay/delete mock, personal text, level resume and restore.
- Existing regression suites: guided path, dictionary/generator, Foundations, partner, hands-free voice, level/path and pronunciation mocks; all 60 level/module renders in the standalone DOM stub.
- All existing runtime storage keys and Worker sources retained. Reading progress has its own versioned key. Self-ratings and recordings do not generate acoustic scores or checked speaking evidence.

## Manual gaps

Real browser playback, microphone permission and layout were not verified: system Chromium binary and Playwright's browser executable are unavailable. Speech synthesis and microphone recording require supported browser/host permissions, and use French-Canada voice preference with French fallback. No live Claude calls or Worker deployment were performed. Custom personal text is not part of the curated dictionary audit and has no automatically generated quiz or translation. The repository has not been updated or merged; this is a standalone/source-package release.
