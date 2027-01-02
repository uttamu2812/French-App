// Bump CACHE_VERSION whenever app code or learning content changes.
const CACHE_VERSION = "v17-14-3-introduction-builder";
const APP_CACHE = `parlons-app-${CACHE_VERSION}`;
const FONT_CACHE = "parlons-fonts";
const APP_FILES = [
  "./parlons.html",
  "./index.html",
  "./modules/adaptive.js",
  "./modules/level-path.js",
  "./modules/guided.js",
  "./modules/reading.js",
  "./modules/exam-speaking-data.js",
  "./modules/exam-speaking.js",
  "./modules/basics-data.js",
  "./modules/basics-replies.js",
  "./modules/basics-question-styles.js",
  "./modules/basics-expansion.js",
  "./modules/basics.js",
  "./modules/question-data.js",
  "./modules/everyday-qa-data.js",
  "./modules/question-audio.js",
  "./modules/question-conversation-data.js",
  "./modules/ai-questions.js",
  "./modules/questions.js",
  "./modules/academy-data.js",
  "./modules/academy.js",
  "./modules/question-formation-data.js",
  "./modules/question-formation.js",
  "./modules/foundations.js",
  "./modules/quick-guide.js",
  "./modules/partner.js",
  "./modules/partner-voice.js",
  "./modules/foundations-data.js",
  "./modules/dictionary.js",
  "./modules/weak.js",
  "./modules/sentence-lab.js",
  "./modules/mastery.js",
  "./modules/important-vocabulary.js",
  "./modules/vocabulary-lab.js",
  "./modules/cognate-data.js",
  "./modules/homophone-data.js",
  "./modules/similar-sound-data.js",
  "./modules/expression-data.js",
  "./app.js",
  "./studio.js",
  "./styles.css",
  "./saison-practice.html",
  "./modules/workbook.js",
  "./icons/icon-maskable-512.png",
  "./data/content.json",
  "./data/reading.json",
  "./data/dictionary.json",
  "./data/a1plus_exercises.json",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(APP_CACHE).then((c) => c.addAll(APP_FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("parlons-app-") && k !== APP_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Google Fonts: serve from cache, refresh in the background.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        const fresh = fetch(req).then((res) => { cache.put(req, res.clone()); return res; }).catch(() => cached);
        return cached || fresh;
      })
    );
    return;
  }

  // App files: cache first, falling back to network (and offline to the app shell).
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) =>
        hit || fetch(req).catch(() => (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))
      )
    );
  }
});
