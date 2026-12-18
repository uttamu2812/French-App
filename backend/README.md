# Existing Cloudflare REST AI Worker

This directory is retained at its original deployment path. It is a separate/legacy Cloudflare REST AI integration, not required by the current V15.4 Claude-only Artifact or offline lessons.

Keep the existing `worker.js` and `wrangler.toml` separate from static website releases. The Worker checks allowed origin, app access token and configured Cloudflare AI credentials. Configure private tokens/keys through secure Worker settings; never place them in frontend code, a committed environment file or a learner's progress backup. Do not change its production endpoint or deploy it without a separately reviewed request.

The optional acoustic pronunciation Worker has its own [README](../optional-pronunciation-worker/README.md) and deployment configuration.
