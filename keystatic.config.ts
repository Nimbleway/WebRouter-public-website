// Keystatic: the editor for WebRouter blog posts. Open http://localhost:4321/keystatic while `npm run dev` runs.
// Posts are saved as Markdoc files in src/content/posts/ and go live through a normal pull request.
// Local mode for now; switching to GitHub mode (editing on the live site) needs a GitHub App on the Nimbleway org.
import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: { kind: 'local' },
  ui: { brand: { name: 'WebRouter Blog' } },
  collections: {
    posts: collection({
      label: 'Blog posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({ label: 'Summary', description: 'One or two sentences for the blog list and link previews.', multiline: true }),
        date: fields.date({ label: 'Publish date', defaultValue: { kind: 'today' } }),
        author: fields.text({ label: 'Author' }),
        draft: fields.checkbox({ label: 'Draft', description: 'Drafts are hidden on the live site.', defaultValue: true }),
        content: fields.markdoc({ label: 'Post' }),
      },
    }),
  },
});
