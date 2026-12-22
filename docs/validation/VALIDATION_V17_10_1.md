# V17.10.1 — Topic Questions automatic advancement

Base: merged PR #30, main commit `4bdcfe42801ec2c3dda82205f2f93e1d57a1bd74`.

## Root cause and correction

The fixed question queue previously advanced on correct feedback only when the hands-free microphone loop was active and audio playback completed. Manually typed answers, manual/native/host speech submissions, and hosts without speech recognition were therefore left on the accepted item.

- Default automatic advancement in both Topic Questions directions uses Claude's accepted/correct status, independent of the microphone loop. After feedback playback, the next prompt is displayed and spoken if Auto speak is enabled. With audio disabled the next prompt is displayed immediately.
- Failed feedback audio still advances visually, with manual playback available and automatic microphone capture paused. Explicitly stopping audio or leaving the activity cancels pending progression. Late callbacks cannot skip an item.
- Corrections, coaching and uncertain responses stay on the current question. Retrying from the correction card submits the reply to Claude for re-evaluation. Corrected retries can advance normally. Pronunciation repeat-and-compare stays manual.
- The new session preference **Next question after a correct reply** defaults on; disable it to review the original recording or feedback at your own pace. Manual Next and Skip remain available.
- Final item completion and canonical resume/progress behavior are preserved. No learning content or progress schemas changed.

## Automated checks

`tests/test-camille-questions.mjs` covers the existing hands-free flow plus manual typed answers without native speech recognition, host speech auto-send, native manual speech, accepted correction retry, audio disabled, playback failure, cancellation/late callbacks, manual opt-out, correction/uncertainty/coaching pause, final-item completion and both question directions. Speech recognition, Claude replies and TTS are mocked.

`npm run build` and the full `npm test` suite passed locally. The responsive browser script now also exercises the actual typed answer UI with a stubbed Claude host: correct advances, correction stays, accepted retry advances. Local Chromium executable is unavailable, so real-browser checks await CI. Real Claude host, microphone and voice quality require manual validation.
