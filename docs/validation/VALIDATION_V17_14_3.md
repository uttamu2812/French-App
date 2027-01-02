# V17.14.3 — Aligned introduction builder

## Scope
- Replaced all six bilingual fill-in templates and cues with the structure of the approved Arjun introduction. Grouped the exact B1 model text in speaking order; model playback and assembled personal draft use that order.
- Retained all six theme IDs, 42 question IDs, question category and mock order, private profile import and existing progress and backup schemas. Private imported models retain their previous section order.
- Added four exact offline glosses.

## Validation
- Focused test asserts that assembled French and English models match the full B1 script, the new templates cover all relevant sections and facts, draft/audio order is correct, and private profile order remains compatible.
- The browser harness checks the six visible section IDs and updated template text.
- Full local automated suite and generated build passed (npm run build and npm test). Real browser, microphone and Claude checks remain unverified locally.
