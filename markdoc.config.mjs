// Custom Markdoc tags for blog posts.
// {% embed src="/blog/assets/x.html" title="..." height=420 /%} puts an interactive page in the post.
import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    embed: {
      render: component('./src/components/Embed.astro'),
      selfClosing: true,
      attributes: {
        src: { type: String, required: true },
        title: { type: String, required: true },
        height: { type: Number },
      },
    },
  },
});
