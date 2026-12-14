# Parlons V7 source project

Run `python3 -m http.server 8000` in this directory and open http://localhost:8000/parlons.html. Do not open via file:// because JSON is loaded using fetch. Service worker requires localhost or HTTPS. Voice availability depends on browser/OS; external AI features retain their existing dependencies. The Saison exercise HTML is extracted from the V7 embedded version. Existing local storage is origin-dependent. New PWA icons are simple speech bubbles.

V8: Both the main app and Saison practice load styles.css. Shared theme tokens, controls and card styling; practice-specific layout is scoped to .practice-page. Dark mode follows system preference. Existing learning data and audio logic are unchanged.

V9: shared compact playback, slow playback and microphone icons; existing actions retained. Navigation labels remain text.

## V11 learning studio
Open Studio for a self-marked daily plan, lesson-specific word ordering, dictation, recording/replay and scripted dialogues. Double-click a word for exact local dictionary matches. Microphone requires localhost or HTTPS. Recording is session-only. Existing learning modules remain available. No AI service or phonetic scoring is included in the new studio. Reference cleanup merges tables with identical headers within a lesson; semantic review remains manual.

## V13 preview: GitHub Pages and AI
Upload the frontend files to a public repository (only publish workbook content if authorized). Enable Pages from main/root. Open index.html. Existing local progress keys are unchanged; adaptive records use a separate key and can be exported/restored. Use the Adaptive and Voice AI tabs. The original Tutor tab retains its legacy host integration; use Voice AI on GitHub Pages.

Cloudflare: install Node.js, enter backend/, edit wrangler.toml ALLOWED_ORIGIN to your Pages origin (no repository path), verify MODEL is currently available, run `npx wrangler login`, `npx wrangler secret put ACCESS_TOKEN` (choose a long random private token), then `npx wrangler deploy`. Keep the account on the Free plan; do not enable paid usage. Enter the deployed HTTPS URL and token in Voice AI. Token is held in page memory only. The gateway restricts origin, requires a token and bounds input/output, but does not implement per-user rate limiting; use for personal use only and rotate token if exposed. No secret belongs in GitHub. Speech recognition may send audio to the browser vendor; cloud mode sends transcript/history to Cloudflare. Local mode is experimental and downloads WebLLM from a CDN; model availability and WebGPU are not guaranteed. Browser speech recognition may still need internet. No phonetic scoring.

Adaptive practice covers vocabulary, grammar, listening and writing using existing content. Weekly assessments are on-demand, not official exams; speaking corrections from AI are recorded separately. Workplace and exam scenarios are AI conversation prompts, not full exam courses. No live provider or browser testing performed.

## V13.2 dictionary and workbook support
Offline dictionary is cached with the application. Double-click a word to see its gloss, related form and available pronunciation; use Add to smart revision, then select A1 in Adaptive. Possible related forms are explicitly marked. See COVERAGE.md for incomplete mapping and source audit. The original page 5 activity 6 bank and example are restored; English hints are supplementary. Existing Cloudflare setup is unchanged. No live browser or AI deployment test was performed.

## V13.3 Weak Areas
Local JSON in localStorage (parlons-weak-v1), export/restore from tab. Tracks selected graded exercises, workbook checks/reveals, adaptive and AI corrections. Self-rated retry is not pronunciation scoring. Existing progress is retained; historical misses are not imported.

## V13.4 Voice AI REST API setup
Existing frontend content and local progress keys are unchanged. The Worker now uses the Cloudflare Workers AI REST API instead of an AI binding. Create a scoped Workers AI API token in Cloudflare (Workers AI access for your account). In backend/wrangler.toml set ALLOWED_ORIGIN to your exact website origin (no path or trailing slash). From backend/ run:

```sh
npx wrangler login
npx wrangler secret put CF_ACCOUNT_ID
npx wrangler secret put CF_AI_TOKEN
npx wrangler secret put ACCESS_TOKEN
npx wrangler deploy
```

Enter the account ID, Cloudflare API token and a separate strong random app password respectively at the prompts. Generate the app password with `openssl rand -hex 32`. In Voice AI enter the deployed Worker HTTPS URL and only the app password. Check connection confirms configuration, not actual upstream authorization; send a message to test AI. Never commit secrets. The frontend uses browser speech recognition and synthesis (fr-CA where available); no cloud audio processing added. Local WebLLM remains experimental. Free quota depends on account and model. If the model is retired, update MODEL to a supported text generation model. Do not publish backend files as static assets. Live deployment not tested.

## V13.5 experimental direct API
Open Voice AI, select Cloudflare Direct API, enter the 32-character account ID and a restricted Workers AI token, and click Check connection. This sends a small real inference request and consumes quota. The token is held in memory only, cleared on reload or mode change, and not exported. Browser scripts/extensions can still access it. Do not use a Global API key. If browser CORS blocks the request, use the existing secure Worker mode; no browser workaround is provided. Existing progress storage is unchanged. Live API and microphone testing require your own account/browser.
