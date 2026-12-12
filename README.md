# Parlons: French from zero

A static web app for learning French from complete beginner (A0) to B1.

## Features

- 67 lessons from A0 to B1
- Sound chart in A0: tap to hear letters A to Z, accents, vowel pairs (ou, oi, au, eau, eu, ai…), nasals (an, en, on, in, un…), consonant groups (ch, gn, qu, ill…) and silent letters, plus a short listening practice
- Searchable A0–B1 vocabulary section
- A1+ Questions tab with unit topics, MCQ, fill-in, rearrangement, matching, listening, translation and reading comprehension
- Daily spaced-repetition review
- Flashcards with audio
- Listening dialogues and dictation
- Make-sentence practice from A0 to B1: write, speak and listen to real lesson sentences
- Short quizzes, sentence-building and grammar drills
- Speaking practice
- Conversation tutor with everyday role-plays (e.g. ordering at a café)
- Daily goals and weekly progress checks
- Light and dark themes, mobile-friendly layout

## Project structure

```
parlons/
├── parlons.html           # app shell and styles
├── app.js                 # app behavior and rendering
├── data/
│   └── content.json       # lessons, vocabulary, dialogues and sound chart
├── sw.js                  # service worker: offline support and caching
├── manifest.webmanifest   # makes the app installable
├── icons/                 # app icons
└── README.md
```

## Running it

No build step and no dependencies to install. Serve the folder over HTTP (required because the app loads its content from JSON):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/parlons.html
```

## Notes

- **Progress** is saved in the browser via `localStorage`, so it is per browser and per device. See "Progress file" below to keep a copy in a file.
- **Audio and speaking practice** use the browser's Web Speech APIs (`speechSynthesis`, `SpeechRecognition`). Voice and microphone support varies by browser; Chrome and Safari work best.
- **Fonts**: uses a local system-font stack for fast, reliable rendering offline.

## Offline and install

When served over `https://` or `http://localhost`, the app registers a service worker that caches the app files and the font, so it works offline after the first visit. Browsers will also offer to install it to the home screen or desktop. Opening the HTML directly from disk (`file://`) is not supported because browsers block loading the external JSON content from that origin.

**When you edit the app or `data/content.json`**, bump `CACHE_VERSION` in `sw.js` so returning users get the new version.

## Progress file

On the **Progress** tab, the **Backup and sync** card lets you keep your progress in a local JSON file.

- **Chrome, Edge and other Chromium browsers:** choose *Create progress file* (or *Open existing file*). The app then saves to that file automatically as you practise and reads it back when you open the app. If the browser asks for permission again in a new session, press *Reconnect*. If the file is newer than the progress in the browser (for example, it was synced from another computer), the file wins.
- **Firefox and Safari:** these browsers can't write to a file on their own, so use *Download backup* and *Restore from file* instead.

The file is plain JSON (`{"app":"parlons","version":1,"saved":...,"known":[...],"progress":{...}}`). Files that aren't Parlons progress files are rejected and never overwritten. Restoring from a file replaces the progress in the browser, so the app asks you to confirm first.

## Publishing on GitHub Pages

Push the whole folder (keep `parlons.html`, `sw.js`, `manifest.webmanifest` and `icons/` together) and enable Pages for the branch. The app will then be at `https://<user>.github.io/<repo>/parlons.html`. Everything uses relative paths, so it works from a repo subfolder. To have the bare `https://<user>.github.io/<repo>/` address open the app, rename `parlons.html` to `index.html` and update the two `parlons.html` references in `sw.js` and the `start_url` in `manifest.webmanifest`.

GitHub Pages caches files for about 10 minutes, so after publishing a change, bump `CACHE_VERSION` in `sw.js` and allow a short delay.
