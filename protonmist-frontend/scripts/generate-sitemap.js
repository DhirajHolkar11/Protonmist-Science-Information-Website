
// scripts/generate-sitemap.js

const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

// Sanity client
const client = createClient({
  projectId: '16ntz0rf',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2023-12-01',
});

// Website domain (without www)
const baseUrl = 'https://protonmist.com';

// Fetch article categories and slugs from Sanity
async function fetchArticles() {
  const articles = await client.fetch(`
    *[_type == "topic" &&
      defined(slug.current) &&
      defined(category)
    ] {
      "slug": slug.current,
      category
    }
  `);

  return articles
    .filter(article => article.slug && article.category)
    .map(article => {
      const category = article.category.toLowerCase();
      return `${baseUrl}/${category}/${article.slug}`;
    });
}

// Generate sitemap
async function generateSitemap() {
  try {
    const articleUrls = await fetchArticles();

    // Static website pages
    const staticPages = [
      `${baseUrl}/`,
      `${baseUrl}/about`,
      `${baseUrl}/blogs`,
      `${baseUrl}/contact`,
      `${baseUrl}/privacy-policy`,
      `${baseUrl}/terms-and-conditions`,
    ];

    // Combine static pages and article URLs
    const allUrls = [...new Set([
      ...staticPages,
      ...articleUrls,
    ])];

    // Generate XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(url => `  <url>
    <loc>${url}</loc>
  </url>`)
  .join('\n')}
</urlset>`;

    // Save sitemap inside public folder
    const filePath = path.join(__dirname, '../public/sitemap.xml');

    fs.writeFileSync(filePath, sitemap, 'utf8');

    console.log('Sitemap generated successfully!');
    console.log(`Total URLs: ${allUrls.length}`);
    console.log(`Article URLs: ${articleUrls.length}`);
    console.log(`File: ${filePath}`);

  } catch (error) {
    console.error('Failed to generate sitemap:', error);
    process.exitCode = 1;
  }
}

generateSitemap();
