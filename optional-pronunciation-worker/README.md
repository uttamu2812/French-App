# Optional Canadian French pronunciation scoring
The free core does not need this service. This optional worker forwards a **user-requested recording and explicitly chosen French reference sentence** to Azure Speech. It returns provider word accuracy estimates and sentence accuracy/fluency/completeness where available. It does not infer specific phonemes, grade spontaneous speech against an unknown intended reference, or provide official TEF/TCF scores. No raw audio is sent to Claude by Parlons.

## Before enabling
1. Create an Azure Speech resource. Inspect current pricing, free-tier eligibility (F0 if available), region and quota. The worker requests baseline scores and no paid prosody add-on. Do not create a paid resource if you want to avoid charges. Nothing here guarantees ongoing free availability. Azure and Cloudflare accounts/quotas are separate.
2. Get the Speech resource key and exact region from Azure. **Do not paste the Azure key into the browser or GitHub.** Make your own long, random private access token. Store both secrets in the Worker.
3. In Cloudflare, create a Worker and use worker.js as source (module Worker), or use Wrangler in this directory. Set environment variables ALLOWED_ORIGINS to the exact origin of the published app, e.g. https://YOUR-USERNAME.github.io (no repo path); comma-separated exact origins are supported. Set AZURE_SPEECH_REGION to the Azure resource region, e.g. canadacentral if that's the actual region. Add secret bindings AZURE_SPEECH_KEY and ACCESS_TOKEN.
4. With Wrangler, after setting the region/origins in wrangler.toml, authenticate and run:
   - npx wrangler secret put AZURE_SPEECH_KEY
   - npx wrangler secret put ACCESS_TOKEN
   - npx wrangler deploy
   Or use the Cloudflare dashboard Settings → Variables and Secrets. Protect the private access token and rotate it if exposed. This single-user service has a size limit, CORS allowlist and token check but no per-user rate limit. Monitor usage or configure a rate limit if you share access. Never allow arbitrary origins. For an Artifact, verify the actual request origin and whether outbound requests are allowed; an opaque or blocked sandbox origin may prevent this feature entirely.
5. In Parlons → AI coaching → Speaking partner → Optional advanced pronunciation assessment, enable it and enter the Worker HTTPS URL and the private access token (not the Azure key). Values are held only in the current tab session. Record a short French sentence, pause, edit the reference to the exact intended sentence, then select Send recording for pronunciation assessment. This action sends audio and the reference to the configured Worker and Azure; use it only with consent and within your quota. No automatic assessment is performed. The Worker doesn't persist recordings; Azure handling is governed by your service configuration and terms.
6. Retry the reference, listen to words with lower provider scores and use Weak Areas for flagged words. Scores depend on recording quality, accent, reference match and recognition. Omission/insertion can be reference mismatch, not necessarily pronunciation errors.

## Contract, hosting and validation
POST the Worker HTTPS endpoint with Authorization: Bearer <private token>, Content-Type: audio/wav and X-Parlons-Reference containing the percent-encoded French text (max 500 characters). Client makes 16kHz mono PCM16 WAV; server validates and bounds requests to 30 seconds. OPTIONS supports exact-origin CORS. Worker uses Azure Speech short-audio REST endpoint with locale fr-CA and returns normalized JSON. No external key is embedded. GitHub Pages or the Artifact only hosts the frontend; the Worker is independently deployed. A compatible Artifact must allow the outbound Worker request; this cannot be assumed. If unavailable, the core playback and transcript coach still work.

Run node test-worker.mjs to verify security checks and the mocked provider response. No live Azure resource, real speech or hosted Artifact was available for this build; live provider results and pricing/quotas must be checked after configuration.

Official docs:
- https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=pronunciation-assessment
- https://learn.microsoft.com/en-us/azure/ai-services/speech-service/rest-speech-to-text-short
- https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment
- https://azure.microsoft.com/pricing/details/cognitive-services/speech-services/
