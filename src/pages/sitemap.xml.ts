import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { absoluteUrl } from '../lib/url';
import { TOOLS } from '../lib/tools-data';
import { RESOURCES } from '../lib/resources';

export const GET: APIRoute = async ({ site }) => {
  const modulos = await getCollection('modulos');
  const staticPaths = [
    '/',
    '/modulos/',
    '/panel/',
    '/herramientas/',
    '/recursos/',
    '/proyecto-final/',
    ...modulos.map((m) => `/modulos/${m.id}/`),
    ...TOOLS.map((t) => `/herramientas/${t.slug}/`),
    ...RESOURCES.map((r) => `/recursos/${r.slug}/`),
  ];

  const today = new Date().toISOString().split('T')[0];
  const urls = staticPaths
    .map(
      (p) => `  <url>
    <loc>${absoluteUrl(p, site)}</loc>
    <lastmod>${today}</lastmod>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
