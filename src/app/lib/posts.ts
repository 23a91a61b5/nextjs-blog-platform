import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const postsDirectory = path.join(process.cwd(), 'content');

export function getAllPosts() {
  if (!fs.existsSync(postsDirectory)) return [];
  
  const fileNames = fs.readdirSync(postsDirectory);
  
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        content,
        readingTime: readingTime(content).text,
        title: data.title || 'Untitled',
        date: data.date || '2026-01-01',
        author: data.author || 'Anonymous',
        excerpt: data.excerpt || '',
      };
    });

  return allPostsData.sort((a: any, b: any) => (a.date < b.date ? 1 : -1));
}