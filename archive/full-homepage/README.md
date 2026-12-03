# Full WebRouter homepage (archived 2026-12-02)

This is the full webrouter.net homepage as it was live before the coming-soon page (PR 37).
It is kept here so it can be brought back at launch. This folder is outside `dist/`, so it is not served.

Also saved as:
- branch `full-homepage`
- tag `full-homepage-2026-12-02`
- commit `5dab951` on `main`

## Bring it back

```bash
git checkout full-homepage-2026-12-02 -- dist/index.html
```

Then commit and deploy. It uses the files already in `dist/assets/` (vendor logos, design SVGs, favicon, share image).
The Request access popup posts to `api/request-access.js` (still deployed), which needs the `SLACK_WEBHOOK_URL` env var on the Vercel project.
