# V17.14.4 — Introduction pronunciation and natural audio

## Scope
- Nine standard B1 paragraph pronunciation hints, six template hints and six derived model hints; independently show/hide English translation and sound hints. Hints are approximate English-style guides, not phonetic scoring or exact Québec phonetics.
- Introduction-only sentence queue, with 0.9× and 0.72× target rate caps, 280/500 ms and 430/720 ms explicit sentence/paragraph gaps, device French voice preference and paragraph replay/highlight.
- Existing voice-speed preference is respected; device voice quality, intrinsic punctuation pauses and actual audio duration vary. No additional network service or paid dependency.
- Private profiles, 42 follow-up prompts, timed interview, reading comprehension, and progress remain compatible.

## Validation
- Focused tests check every template/paragraph hint, exact French/English model content, independent toggles, private-profile behavior, voice selection, ordered sentence playback, rate/gap policies and stale callback cancellation.
- Responsive browser harness verifies presentation at existing sizes and mocked speech at phone/desktop widths (queue, voice, rate and stop).
- Full local automated build and regression suite passed (`npm run build` and `npm test`). Browser harness changes have not yet been run in a real browser locally. Actual browser voice output, microphones and Claude require real device checks.
