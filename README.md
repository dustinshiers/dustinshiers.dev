# dustinshiers.dev

Public portfolio and application-policy site for Dustin Shiers.

## Routes

- `/` — portfolio landing page
- `/hermes-backup` — Hermes Backup application overview
- `/hermes-backup/privacy` — Google Drive integration privacy policy
- `/hermes-backup/terms` — application terms of use

The site intentionally contains no private infrastructure configuration,
credentials, access tokens, backup data, or analytics.

## Development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
npm test
```

The production build targets Cloudflare-compatible infrastructure through
[vinext](https://github.com/cloudflare/vinext).
