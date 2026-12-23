# V17.12.3 validation — Natural male answer voice

## Implemented

- The question voice still uses the V17.12.2 resolver and legacy stored preferences. No change to question speech rate, pitch or language selection.
- Answers use one automatic French voice. Identifiable male voices are preferred; voice names/URIs advertising natural, neural, enhanced, premium, studio or HD quality rank above standard or compact voices. Among equivalent quality, prefer a different speaker, then Canadian French, then a matching voice provider/locale. A higher-quality male voice may be shared with questions if it is the best available option.
- No voice selection dropdowns or swap action. Read-only speaker labels and preview icons remain in both players. Missing male/available French voices and shared-speaker fallbacks are disclosed. No additional provider, paid API, credentials, or external audio upload.
- Content, 78 lessons, local mastery and saved playback position, repetitions, speed, background listening and automatic pagination remain unchanged.

## Automated validation

- `npm run build` and `npm test`: passed. Both generated HTML variants are fresh.
- Targeted mock tests: known natural male selection, legacy question selection, ignoring old answer selection for answer playback, matching provider, fr-CA preference, higher-quality French fallback, one male voice, absent/unknown male voice, and missing saved question choice. Fixed preview routing verified in standalone adapter; both Q&A modes use the selected voices.
- Existing test of 324 repeated lines across two Question Bank pages, exact pause/stop/reload cursor, per-level isolation, background continuation and one-page opt-out remains passing. Existing content and lesson checks pass.
- Responsive browser program updated to verify fixed speaker labels/previews, no voice selector or swap, and answer voice on restored playback. Local Chromium launch attempted but the wrapper's binary `/usr/lib/chromium/chromium` is missing. CI browser verification remains pending.

## Limits

Voice gender and quality are heuristics based on metadata, not measured speech quality. Actual sound, availability and Canadian accent depend on the user's browser and operating system; a quality-labeled voice may still sound synthetic. No audible device playback was verified here. A suitable enhanced French male voice must be installed or offered by the browser to achieve the preferred sound. An existing saved question voice is preserved whenever it remains available. No live Claude or Worker change was needed.
