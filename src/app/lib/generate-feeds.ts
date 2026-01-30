import fs from 'fs';
import { getAllPosts } from './posts';

export function generateFeeds() {
  const posts = getAllPosts();
  const baseUrl = 'http://localhost:3000';

  // Sitemap
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url><loc>${baseUrl}/</loc></url>
      ${posts.map(post => `<url><loc>${baseUrl}/posts/${post.slug}</loc></url>`).join('')}
    </urlset>`;
  
  // RSS
  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0">
      <channel>
        <title>My Blog</title>
        <link>${baseUrl}</link>
        <description>Next.js Blog</description>
        ${posts.map(post => `
          <item>
            <title>${post.title}</title>
            <link>${baseUrl}/posts/${post.slug}</link>
            <pubDate>${new Date(post.date).toUTCString()}</pubDate>
          </item>`).join('')}
      </channel>
    </rss>`;

  if (!fs.existsSync('./public')) fs.mkdirSync('./public');
  fs.writeFileSync('./public/sitemap.xml', sitemap);
  fs.writeFileSync('./public/rss.xml', rss);
}