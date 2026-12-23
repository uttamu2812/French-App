# V17.12.4 validation — Question formation, complete continuous Q&A and one microphone

## Delivery

- Question Formation puts inversion first in the rule guide, question examples, sentence builder and comparison table. Natural direct questions (such as "Où est la gare ?") are identified rather than forced into unnatural inversion. The 26 additional guide patterns bring the total to 56; English meanings, three French styles, usage notes and normal/slow French audio are available.
- The continuous player covers all 500 distinct Question Bank intents at every level. Earlier: 396 pairs, 389 distinct intents. Now: 507 pairs, including the original 396 with unchanged IDs and order, 111 supplemental pairs with stable bank IDs, and seven retained alternate exchanges. All supplemental pairs have all three question styles and level-appropriate replies.
- Continuous playback retains question/answer voice routing, repetitions, speed, topic filters and cursor. A finished legacy checkpoint resumes at the first newly available pair within its topic (if any), paused. Existing incomplete checkpoints preserve their position.
- Conversation, Ask and Reply practice now use a single Speak/Stop speaking control for simultaneous original audio recording and French speech-to-text when supported. Results include the original clip and a separate editable transcript. Review and submit explicitly. Retry/delete/navigation dispose of the temporary recording; cancellation suppresses stale results. A supported record-only or Claude-host dictation fallback is available when combined capture fails or is unavailable. No new recording persistence or external AI provider was introduced.

## Automated results

- `npm run build` and `npm test`: passed, including generated HTML freshness, all 26 test scripts, all 78 lessons and their five stages, 64 standalone level/module navigation renders, existing progress/backup checks and Worker mocks.
- Formation: 56 guide patterns, 142 comparison rows; 150,384 supported generator parameter cases, 38,336 unique generated French questions and 3,291 distinct mapped tokens. Inversion-first controls verified. Original level drill decks remain identical (A0: 33; A1: 118; A2/B1: 142 each).
- Continuous Q&A: full 500-intent coverage and 507 pairs at each of four levels; supplemental French lookup verified. Original 396 IDs/order and existing source mappings retained. Tested transition from legacy pair 396, automated playback through all 111 new pairs, normal/slow order, repetitions, topic/level filters, completion, legacy resume and exact pause/reload behavior.
- Conversation: mock combined recorder/recognition starts with one button; stop, local playback, separately editable transcript, wrong-script rejection, blocked checks while recording, stale callbacks, deletion, fallback and preserved progress verified. Native voice test covers partial clip retention when speech recognition fails; the existing Camille voice behavior also passes.
- Responsive browser program now checks the new formation and mic controls and full player count across six viewports. Local headless Chromium launch failed: wrapper references missing `/usr/lib/chromium/chromium`. The real browser test remains to be run by CI.

## Remaining limits

Real microphone permissions, concurrent native recorder/recognizer support, speech recognition accuracy, actual Canadian French voice availability and live Claude integration were not verified on a physical device. Browser recognition may use the browser vendor's speech service. Combined capture depends on both APIs and the host permissions; fallback capture may provide only a recording or only a transcript. Recordings are temporary and local to the open page. Existing progress schemas and Claude-only AI configuration were preserved. English and French examples were reviewed as authored learning material; this is not a certification of native audio quality or every possible conversational reply.
