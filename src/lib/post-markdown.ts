// Turns a post's Markdoc source into plain Markdown for agents (served at /blog/<slug>.md).
// Markdoc-only syntax becomes standard Markdown: {% table %} → a pipe table, {% embed %} → a link,
// and site paths become absolute URLs.
const SITE = 'https://webrouter.net';

const abs = (url: string) => (url.startsWith('/') ? SITE + url : url);
const cell = (s: string) => s.trim().replace(/\|/g, '\\|');

function tableToMarkdown(body: string): string {
  const rows = body
    .split(/^---\s*$/m)
    .map((row) => row.split(/^\* /m).map((c) => c.trim()).filter(Boolean).map((c) => cell(c.replace(/\s*\n\s*/g, ' '))))
    .filter((r) => r.length);
  if (!rows.length) return '';
  const [head, ...rest] = rows;
  const line = (r: string[]) => `| ${r.join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rest.map(line)].join('\n');
}

export function postToMarkdown(post: { id: string; body?: string; data: { title: string; description?: string; date: Date; author?: string } }): string {
  const url = `${SITE}/blog/${post.id}`;
  let md = post.body ?? '';

  md = md.replace(/\{%\s*table\s*%\}([\s\S]*?)\{%\s*\/table\s*%\}/g, (_, inner) => tableToMarkdown(inner));
  md = md.replace(/\{%\s*embed\s+([^%]*?)\/%\}/g, (_, attrs: string) => {
    const src = /src="([^"]+)"/.exec(attrs)?.[1] ?? '';
    const title = /title="([^"]+)"/.exec(attrs)?.[1] ?? 'Interactive figure';
    return `[Interactive figure: ${title}](${abs(src)})`;
  });
  // Absolute URLs for images and links that point at this site.
  md = md.replace(/(!?\[[^\]]*\]\()(\/[^)\s]+)/g, (_, pre, path) => pre + abs(path));

  const date = post.data.date.toISOString().slice(0, 10);
  const head = [
    `# ${post.data.title}`,
    '',
    [post.data.author && `By ${post.data.author}`, date].filter(Boolean).join(' · '),
    post.data.description ? `\n> ${post.data.description}` : '',
    '',
    `Source: ${url}`,
    '',
    '---',
    '',
    '',
  ].join('\n');

  return head + md.trim() + '\n';
}
