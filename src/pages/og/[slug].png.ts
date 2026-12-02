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
  const png = term
    ? await articleCard(term.data.fullName ? `${term.data.term}: ${term.data.fullName}` : term.data.term, 'Glossary')
    : post
      ? await articleCard(post.data.title, formatDate(post.data.pubDate))
      : await profileCard();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
