# Parlons V16.9 — Question & Conversation Mastery

## Scope
- 160 unique intents across 16 topics; 640 distinct level forms, 480 style models, 320 retained earlier examples.
- 160 curated example reply sets with English translations (A0 short, A1 full, shared expanded A2/B1), 63 negative alternatives, 16 guided topic sequences.
- 12 transformations, 8 common mistakes, 10 daily questions and 5 self-reported workout stages per day and level.
- The 68 new exact offline dictionary entries cover the new text. The question and reply tests resolve 5,591 question/earlier-form and 5,190 reply token occurrences; also check transformation statements and corrected mistake examples. Deliberately incorrect examples are not used as valid French models.
- Existing 78 lessons, Claude-only coaching, Canadian French voice selection, original local progress keys, sentence drills and global study level retained.

## Automated verification
Run `npm run build` and `npm test`. Tests cover content inventory, dictionary resolution, render of all main modules at each level, question style playback and cancellation, Q&A repeat order, dictation audio gate, sample reply reveal and matching, scenario navigation, transformation check, daily plan level isolation, local restore, service-worker cache paths and standalone build consistency. 

## Limitations
- Example replies and scenario sequences are curated, not dynamic offline dialogue; Claude feedback/partner requires the existing available Claude connection. A2 and B1 share expanded model replies.
- Answer matches and self-confidence do not certify pronunciation or CEFR level. Other valid replies may not match a saved model. Daily time and completion are recommendations/self-report.
- Subject questions may use a natural direct form instead of inversion. Example prices, dates and appointment details are hypothetical.
- Real browser microphone and French voice availability, actual Camille connection, and visual layout on physical devices require manual verification; automated mocks do not establish these.
