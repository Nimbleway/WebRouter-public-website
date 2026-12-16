// Markdown copy of each post for agents and LLM tools: /blog/<slug>.md
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { postToMarkdown } from '../../lib/post-markdown';

export async function getStaticPaths() {
  const posts = await getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(postToMarkdown(props.post), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
