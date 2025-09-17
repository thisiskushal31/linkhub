#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

// Blog post slugs - this should match your BLOG_POST_SLUGS from config
const BLOG_POST_SLUGS = [
  'getting-started-with-react',
  'typescript-best-practices',
  'tailwind-css-tips'
];

const baseUrl = 'https://yourusername.github.io/your-blog-repo';
const currentDate = new Date().toISOString().split('T')[0];

function generateSitemap() {
  let sitemap = `<?xml version="1.0" encoding="utf-8" standalone="yes" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`;

// Add all blog post URLs
BLOG_POST_SLUGS.forEach(slug => {
  sitemap += `
  <url>
    <loc>${baseUrl}/#/blog/${slug}</loc>
    <lastmod>2025-08-24</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`;
});

  sitemap += `
</urlset>`;

  return sitemap;
}

// Generate and write sitemap
const sitemap = generateSitemap();
fs.writeFileSync('sitemap.xml', sitemap);

console.log(`✅ Generated sitemap with ${BLOG_POST_SLUGS.length + 1} URLs`);
console.log(`📄 Sitemap saved to: sitemap.xml`);
console.log(`🔗 Base URL: ${baseUrl}`);
console.log(`📅 Generated on: ${currentDate}`);
