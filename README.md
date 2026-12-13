# Parlons V7 source project

Run `python3 -m http.server 8000` in this directory and open http://localhost:8000/parlons.html. Do not open via file:// because JSON is loaded using fetch. Service worker requires localhost or HTTPS. Voice availability depends on browser/OS; external AI features retain their existing dependencies. The Saison exercise HTML is extracted from the V7 embedded version. Existing local storage is origin-dependent. New PWA icons are simple speech bubbles.

V8: Both the main app and Saison practice load styles.css. Shared theme tokens, controls and card styling; practice-specific layout is scoped to .practice-page. Dark mode follows system preference. Existing learning data and audio logic are unchanged.

V9: shared compact playback, slow playback and microphone icons; existing actions retained. Navigation labels remain text.

## V11 learning studio
Open Studio for a self-marked daily plan, lesson-specific word ordering, dictation, recording/replay and scripted dialogues. Double-click a word for exact local dictionary matches. Microphone requires localhost or HTTPS. Recording is session-only. Existing learning modules remain available. No AI service or phonetic scoring is included in the new studio. Reference cleanup merges tables with identical headers within a lesson; semantic review remains manual.
