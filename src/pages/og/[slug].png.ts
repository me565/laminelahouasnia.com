import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import type { APIRoute } from 'astro';
import { articleCard, profileCard } from '../../lib/og';
import { formatDate, getGlossary, getPosts } from '../../lib/site';

export async function getStaticPaths() {
  const posts = await getPosts();
  const terms = await getGlossary();
  return [
    { params: { slug: 'profile' }, props: { post: undefined } },
    ...posts.map((post) => ({ params: { slug: post.id }, props: { post } })),
    ...terms.map((t) => ({ params: { slug: `glossary-${t.id}` }, props: { term: t } })),
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const { post, term } = props as {
    post?: Awaited<ReturnType<typeof getPosts>>[number];
    term?: Awaited<ReturnType<typeof getGlossary>>[number];
  };
  // Articles and glossary entries with an illustration share the picture itself (1200 x 630).
  const art = post
    ? path.resolve(`src/assets/writing/${post.id}.png`)
    : term
      ? path.resolve(`src/assets/glossary/${term.id}.png`)
      : undefined;
  if (art && fs.existsSync(art)) {
    const pic = await sharp(art).resize(1200, 630, { fit: 'cover', position: 'centre' }).png().toBuffer();
    return new Response(pic, { headers: { 'Content-Type': 'image/png' } });
  }
  const png = term
    ? await articleCard(term.data.fullName ? `${term.data.term}: ${term.data.fullName}` : term.data.term, 'Glossary')
    : post
      ? await articleCard(post.data.title, formatDate(post.data.pubDate))
      : await profileCard();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
