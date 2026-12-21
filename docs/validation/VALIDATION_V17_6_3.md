# V17.6.3 — Everyday replies

- Vocabulary → Everyday replies: 77 useful conversational expressions (35 A0, 42 A1). Added 49 stable vocabulary IDs and tagged 28 existing entries without changing their original IDs, translations, levels, or topics. Essential replies appear first; English search aliases, approximate English pronunciation hints, and usage notes are provided. Normal/slow French audio uses the existing player. No new navigation level.
- Clear distinction between "I have no questions" (Je n'ai pas de questions), "No problem" (Pas de problème) and "No way" (Pas question !).
- Added 51 dictionary keys; all 77 reply phrases and their constituent French words resolve locally (including supported elisions). Canonical vocabulary: 4,425; dictionary: 10,520 keys. Original dictionary records retained.
- Existing favorite, practice, level and weak-area storage is preserved. Reply-specific recognition accepts curated equivalent English meanings; French model practice tolerates punctuation differences without dropping accents or words.
- `npm run build` and `npm test` passed, including the targeted everyday-reply regression, 78-lesson artifact rendering and all 64 level/module navigation renders. The static and standalone Claude HTML were regenerated; the service-worker cache version was incremented.
- Added desktop/tablet/mobile browser regression checks to the six-viewport Chromium workflow. Actual browser screenshots/results depend on CI for this revision; automated local audio checks exercise handlers, not audible voice quality or Claude.
