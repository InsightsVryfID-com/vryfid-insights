import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const SITE_URL = 'https://insights.vryfid.com';
const articlesDir = join(process.cwd(), 'src', 'content', 'articles');

function generateSitemap() {
  const files = readdirSync(articlesDir).filter(f => f.endsWith('.md'));

  const articleUrls = files.map(file => {
    const slug = file.replace('.md', '');
    const content = readFileSync(join(articlesDir, file), 'utf-8');
    const dateMatch = content.match(/pubDate:\s*(\d{4}-\d{2}-\d{2})/);
    const lastmod = dateMatch ? dateMatch[1] : new Date().toISOString().split('T')[0];

    return `  <url>
    <loc>${SITE_URL}/${slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
${articleUrls.join('\n')}
</urlset>`;

  writeFileSync(join(process.cwd(), 'public', 'sitemap.xml'), sitemap);
  console.log(`Sitemap generated with ${files.length} articles`);
}

generateSitemap();
