# V17.6.7 — Full Learning Roadmap

## Scope

- Lessons now has a single catalogue containing all 78 unique lesson links inside four expandable curriculum sections. The selected-level picker is absent from the catalogue and five lesson stages; passive level headings and lesson position labels retain curriculum order.
- All sections can be visited without altering the level preference in other views. Full roadmap is available inside each lesson. Previous/next navigation runs across the ordered curriculum.
- Most-recent resume in Lessons and selected-level resume on Today use existing keys. New lesson activity records against the lesson's original level. Contextual AI lesson coaching uses explicit lesson context; generic AI situations use the selected study level.
- No curriculum, vocabulary, dictionary or exercise data changed from V17.6.6. No stored progress migration or deleted feature.

## Validation

- `npm run build` and `npm test`: passed, including generated HTML parity, syntax/cache checks, existing learning tests and all 78 lessons across five stages.
- Shell regression: select A0, open B1 lesson, answer the rule check, verify that B1 activity grows while A0 activity and the selected level remain unchanged; resume the B1 examples from Lessons, then verify Vocabulary remains at A0 and Today resumes A0.
- The browser workflow includes all 78 catalogue links, four expandable sections, no level selector, cross-level article/colour reference visits, and unchanged selected level. Live desktop and mobile browser validation is pending: local Chromium executable was unavailable during the preceding release, and CI has not run for these local changes. Actual speech and live Claude not retested.
- All V17.6.6 similar-sound and previous homophone regression checks passed.

Static and standalone builds regenerated; service-worker cache bumped. Changes are prepared locally, not published.
