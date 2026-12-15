export const prerender = false;

import type { APIRoute } from 'astro';
import { getSitemapEntries } from '~/lib/content';
import { canonicalSiteOrigin, isIndexableHost } from '~/lib/indexing';

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ request }) => {
  const isIndexable = isIndexableHost(request.headers.get('host'));
  const origin = isIndexable ? canonicalSiteOrigin() : new URL(request.url).origin;
  const entries = await getSitemapEntries();
  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = escapeXml(`${origin}${path === '/' ? '/' : path}`);
      return `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'private, no-store',
      ...(!isIndexable ? { 'X-Robots-Tag': 'noindex, nofollow' } : {}),
    },
  });
};
