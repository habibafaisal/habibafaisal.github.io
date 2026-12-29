// Open Graph images, generated at build time: /og/home.png, /og/work.png, /og/writing/<id>.png, ...
import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg } from '../../lib/og';
import { getPosts, formatDate } from '../../lib/posts';
import { NAME } from '../../consts';

export const getStaticPaths = (async () => {
  // Section pages already carry the name bottom-right, so the subtitle is the site's host.
  const siteName = new URL(import.meta.env.SITE).host;
  const pages = [
    { slug: 'home', title: NAME, subtitle: 'software engineer · karachi' },
    { slug: 'work', title: 'work', subtitle: siteName },
    { slug: 'writing', title: 'writing', subtitle: siteName },
    { slug: 'about', title: 'about', subtitle: siteName },
    { slug: 'thoughts', title: 'thoughts', subtitle: siteName },
    { slug: 'posts', title: 'posts', subtitle: siteName },
    { slug: 'bookmarks', title: 'bookmarks', subtitle: siteName },
    { slug: 'mellow', title: 'mellow for google docs', subtitle: 'dark mode and a writer sidebar' },
    { slug: 'falcon', title: 'falcon', subtitle: 'a claude code harness for careful projects' },
  ];
  const posts = (await getPosts()).map((p) => ({
    slug: `writing/${p.id}`,
    title: p.data.title,
    subtitle: formatDate(p.data.date),
  }));
  return [...pages, ...posts].map(({ slug, title, subtitle }) => ({
    params: { slug },
    props: { title, subtitle },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg({ title: props.title, subtitle: props.subtitle });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
