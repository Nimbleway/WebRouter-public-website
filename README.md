# webrouter.net

The WebRouter website, served at webrouter.net from Vercel.

- `public/index.html`: the homepage (currently the coming-soon page). Static, copied to the site root as is.
- `src/`: the blog at `/blog`, built with [Astro](https://astro.build).
- `api/`: Vercel functions (`/api/request-access` posts Managed WebRouter access requests to Slack).
- `archive/full-homepage/`: the full homepage from before the coming-soon page, kept for launch.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321/blog. In dev mode the homepage is at http://localhost:4321/index.html.

## Write a blog post

1. Run `npm run dev` and open http://localhost:4321/keystatic. This is [Keystatic](https://keystatic.com), the blog editor.
2. Click **Blog posts**, then **Add**. Fill in the title, summary, date and author, and write the post.
3. Leave **Draft** ticked while you work. Drafts show on your local blog but never on the live site.
4. When it's ready, untick **Draft** and save. Keystatic writes the post to `src/content/posts/<slug>.mdoc`.
5. Commit the new file, open a pull request, and merge it. Then deploy (below).

You can also write a post by hand: add a `.mdoc` file to `src/content/posts/` with the same frontmatter as `example-post.mdoc`.

Images: put them in `public/blog/` and reference them as `/blog/<file>`.

## Deploy

The Vercel project isn't connected to this repo, so deploy from a checkout of `main` with the Vercel CLI (`vercel deploy --prod`), linked to the project that serves webrouter.net.

Vercel runs `npm install` and `npm run build` (see `vercel.json`) and serves `dist/`.

Keystatic runs only in local dev for now. To edit posts on the live site instead, Keystatic needs its GitHub mode, which requires a GitHub App on the Nimbleway org.
